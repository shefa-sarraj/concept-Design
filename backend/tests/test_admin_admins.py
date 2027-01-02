import pytest

from app.core.security import create_token, hash_password, verify_password
from app.models import Admin
from tests.conftest import ADMIN_EMAIL, ADMIN_PASSWORD

URL = "/api/admin/admins"
NEW_PASSWORD = "a first password for tests"


@pytest.fixture
def other(db) -> Admin:
    account = Admin(email="other@example.com", password_hash=hash_password(NEW_PASSWORD))
    db.add(account)
    db.commit()
    return account


def sign_in(client, email, password):
    return client.post("/api/auth/login", data={"username": email, "password": password})


@pytest.mark.parametrize(("method", "path"), [("get", URL), ("post", URL), ("patch", f"{URL}/1")])
def test_the_admins_list_needs_a_token(client, method, path):
    assert client.request(method, path, json={}).status_code == 401


def test_the_list_shows_every_admin_without_passwords(client, auth, other):
    response = client.get(URL, headers=auth)

    assert response.status_code == 200
    rows = response.json()
    assert [row["email"] for row in rows] == [ADMIN_EMAIL, "other@example.com"]
    assert all(row["active"] for row in rows)
    assert "password_hash" not in rows[0]


def test_an_admin_can_add_one_who_can_then_sign_in(client, auth):
    response = client.post(
        URL, headers=auth, json={"email": "  New@Example.com ", "password": NEW_PASSWORD}
    )

    assert response.status_code == 201
    assert response.json()["email"] == "new@example.com"
    assert sign_in(client, "new@example.com", NEW_PASSWORD).status_code == 200


def test_the_same_email_cannot_be_added_twice(client, auth):
    response = client.post(
        URL, headers=auth, json={"email": ADMIN_EMAIL.upper(), "password": NEW_PASSWORD}
    )

    assert response.status_code == 409


@pytest.mark.parametrize(
    "body",
    [
        {"email": "not an email", "password": NEW_PASSWORD},
        {"email": "new@example.com", "password": "too short"},
    ],
)
def test_a_bad_email_or_short_password_is_refused(client, auth, body):
    assert client.post(URL, headers=auth, json=body).status_code == 422


def test_a_turned_off_admin_is_locked_out_at_once(client, auth, other):
    their_token = {"Authorization": f"Bearer {create_token(other.id)}"}

    response = client.patch(f"{URL}/{other.id}", headers=auth, json={"active": False})

    assert response.status_code == 200
    assert response.json()["active"] is False
    assert client.get("/api/auth/me", headers=their_token).status_code == 401
    assert sign_in(client, "other@example.com", NEW_PASSWORD).status_code == 401


def test_a_turned_off_admin_can_be_turned_back_on(client, db, auth, other):
    other.active = False
    db.commit()

    response = client.patch(f"{URL}/{other.id}", headers=auth, json={"active": True})

    assert response.json()["active"] is True
    assert sign_in(client, "other@example.com", NEW_PASSWORD).status_code == 200


def test_no_one_can_turn_themselves_off(client, auth, admin, other):
    response = client.patch(f"{URL}/{admin.id}", headers=auth, json={"active": False})

    assert response.status_code == 409
    assert response.json() == {"detail": "You can't turn off your own account."}


def test_turning_off_an_unknown_admin_is_404(client, auth):
    assert client.patch(f"{URL}/999999", headers=auth, json={"active": False}).status_code == 404


def test_an_admin_can_change_their_own_password(client, db, auth, admin):
    response = client.post(
        "/api/auth/password",
        headers=auth,
        json={"current_password": ADMIN_PASSWORD, "new_password": NEW_PASSWORD},
    )

    assert response.status_code == 204
    db.refresh(admin)
    assert verify_password(NEW_PASSWORD, admin.password_hash)
    assert sign_in(client, ADMIN_EMAIL, ADMIN_PASSWORD).status_code == 401
    assert sign_in(client, ADMIN_EMAIL, NEW_PASSWORD).status_code == 200


def test_the_password_is_not_changed_without_the_current_one(client, db, auth, admin):
    response = client.post(
        "/api/auth/password",
        headers=auth,
        json={"current_password": "wrong password", "new_password": NEW_PASSWORD},
    )

    assert response.status_code == 400
    db.refresh(admin)
    assert verify_password(ADMIN_PASSWORD, admin.password_hash)


def test_a_new_password_must_be_long_enough(client, auth):
    response = client.post(
        "/api/auth/password",
        headers=auth,
        json={"current_password": ADMIN_PASSWORD, "new_password": "short"},
    )

    assert response.status_code == 422
