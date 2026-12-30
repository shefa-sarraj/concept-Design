import pytest
from sqlalchemy import select

from app.core.config import settings
from app.models import Message, MessageStatus

LETTER = {
    "name": "Sara Khalil",
    "email": "sara@example.com",
    "phone": "+970 599 000 000",
    "service": "Landscape design",
    "message": "I would like a design for our garden.",
    "lang": "en",
}


def test_a_letter_is_saved(client, db):
    response = client.post("/api/messages", json=LETTER)

    assert response.status_code == 201
    receipt = response.json()
    assert set(receipt) == {"id", "created_at"}

    saved = db.scalars(select(Message)).one()
    assert saved.id == receipt["id"]
    assert saved.name == "Sara Khalil"
    assert saved.body == LETTER["message"]
    assert saved.service == "Landscape design"
    assert saved.status == MessageStatus.new


def test_text_is_trimmed_and_an_empty_phone_is_none(client, db):
    letter = {**LETTER, "name": "  Sara  ", "phone": "   "}

    assert client.post("/api/messages", json=letter).status_code == 201

    saved = db.scalars(select(Message)).one()
    assert saved.name == "Sara"
    assert saved.phone is None


def test_an_arabic_letter_keeps_its_language(client, db):
    letter = {**LETTER, "name": "سارة", "message": "بدي أصمم حديقة البيت.", "lang": "ar"}

    assert client.post("/api/messages", json=letter).status_code == 201
    assert db.scalars(select(Message)).one().lang == "ar"


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("name", "S"),
        ("email", "not-an-email"),
        ("phone", "call me"),
        ("service", "Painting"),
        ("message", "Hi"),
        ("lang", "fr"),
    ],
)
def test_a_bad_field_is_refused_and_nothing_is_saved(client, db, field, value):
    response = client.post("/api/messages", json={**LETTER, field: value})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["body", field]
    assert db.scalars(select(Message)).first() is None


def test_a_missing_field_is_refused(client):
    letter = {key: value for key, value in LETTER.items() if key != "email"}

    assert client.post("/api/messages", json=letter).status_code == 422


def test_too_many_letters_from_one_visitor_are_refused(client):
    for _ in range(settings.messages_per_hour):
        assert client.post("/api/messages", json=LETTER).status_code == 201

    response = client.post("/api/messages", json=LETTER)

    assert response.status_code == 429
    assert int(response.headers["Retry-After"]) > 0


def test_the_site_may_call_the_api_but_other_sites_may_not(client):
    def preflight(origin):
        return client.options(
            "/api/messages",
            headers={"Origin": origin, "Access-Control-Request-Method": "POST"},
        )

    allowed = preflight("https://concept-design-wheat.vercel.app")
    assert allowed.headers["access-control-allow-origin"] == (
        "https://concept-design-wheat.vercel.app"
    )
    assert "access-control-allow-origin" not in preflight("https://example.com").headers
