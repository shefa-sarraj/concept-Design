import jwt
import pytest

from app.core.config import settings
from app.core.security import create_token, hash_password, verify_password
from app.main import app
from tests.conftest import ADMIN_EMAIL, ADMIN_PASSWORD


def login(client, email=ADMIN_EMAIL, password=ADMIN_PASSWORD):
    return client.post("/api/auth/login", data={"username": email, "password": password})


def test_a_password_is_stored_as_a_hash_that_checks_out():
    stored = hash_password("secret words")

    assert "secret words" not in stored
    assert stored.startswith("$argon2")
    assert verify_password("secret words", stored)
    assert not verify_password("other words", stored)
    assert not verify_password("secret words", "not a hash")


def test_signing_in_gives_a_token_that_opens_the_admin(client, admin):
    response = login(client)

    assert response.status_code == 200
    body = response.json()
    assert body["token_type"] == "bearer"
    assert body["expires_in"] == settings.token_minutes * 60

    me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {body['access_token']}"})
    assert me.status_code == 200
    assert me.json()["email"] == ADMIN_EMAIL
    assert me.json()["last_login_at"] is not None


def test_the_email_is_not_case_sensitive(client, admin):
    assert login(client, email="  Admin@Example.COM ").status_code == 200


@pytest.mark.parametrize(
    ("email", "password"),
    [(ADMIN_EMAIL, "wrong password"), ("nobody@example.com", ADMIN_PASSWORD)],
)
def test_a_wrong_email_or_password_gets_the_same_answer(client, admin, email, password):
    response = login(client, email, password)

    assert response.status_code == 401
    assert response.json() == {"detail": "Wrong email or password."}


def test_a_locked_account_cannot_sign_in_or_use_its_token(client, db, admin, auth):
    admin.active = False
    db.commit()

    assert login(client).status_code == 401
    assert client.get("/api/auth/me", headers=auth).status_code == 401


def test_too_many_sign_in_attempts_are_refused(client, admin):
    for _ in range(settings.logins_per_15_minutes):
        login(client, password="guess")

    response = login(client)  # even the right password must wait

    assert response.status_code == 429
    assert int(response.headers["Retry-After"]) > 0


@pytest.mark.parametrize(
    "token",
    [
        "not-a-token",
        jwt.encode({"sub": "1"}, "a different secret that is long enough", algorithm="HS256"),
    ],
)
def test_a_forged_or_broken_token_is_refused(client, admin, token):
    response = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == 401


def test_an_expired_token_is_refused(client, admin):
    token = create_token(admin.id, minutes=-1)

    assert (
        client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"}).status_code == 401
    )


def admin_routes():
    for path, operations in app.openapi()["paths"].items():
        if path.startswith("/api/admin"):
            for method in operations:
                yield method, path.replace("{message_id}", "1").replace("{slug}", "x")


@pytest.mark.parametrize(("method", "path"), list(admin_routes()))
def test_every_admin_route_needs_a_token(client, method, path):
    response = client.request(method, path, json={})

    assert response.status_code == 401
    assert response.headers["WWW-Authenticate"] == "Bearer"
