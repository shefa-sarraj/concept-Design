from datetime import UTC, datetime, timedelta

import pytest

from app.models import Message, MessageStatus


@pytest.fixture
def letters(db):
    """Three letters a minute apart; the newest is the last one."""
    start = datetime(2026, 12, 1, tzinfo=UTC)
    rows = [
        Message(
            name=f"Visitor {i}",
            email=f"v{i}@example.com",
            service="Interior design",
            body=f"Letter number {i}.",
            lang="en",
            status=status,
            created_at=start + timedelta(minutes=i),
        )
        for i, status in enumerate([MessageStatus.new, MessageStatus.read, MessageStatus.new])
    ]
    db.add_all(rows)
    db.commit()
    return rows


def test_the_inbox_lists_letters_newest_first(client, auth, letters):
    page = client.get("/api/admin/messages", headers=auth).json()

    assert page["total"] == 3
    assert [m["name"] for m in page["items"]] == ["Visitor 2", "Visitor 1", "Visitor 0"]
    assert page["items"][0]["message"] == "Letter number 2."


def test_the_inbox_filters_by_status_and_pages(client, auth, letters):
    new = client.get("/api/admin/messages", params={"status": "new"}, headers=auth).json()
    assert new["total"] == 2

    second = client.get("/api/admin/messages", params={"size": 2, "page": 2}, headers=auth).json()
    assert second["total"] == 3
    assert [m["name"] for m in second["items"]] == ["Visitor 0"]


def test_a_letter_is_marked_read_then_archived(client, auth, letters):
    path = f"/api/admin/messages/{letters[0].id}"

    assert client.patch(path, json={"status": "read"}, headers=auth).json()["status"] == "read"
    assert client.patch(path, json={"status": "archived"}, headers=auth).status_code == 200
    assert client.get(path, headers=auth).json()["status"] == "archived"
    assert client.patch(path, json={"status": "spam"}, headers=auth).status_code == 422


def test_a_letter_is_deleted(client, auth, letters):
    path = f"/api/admin/messages/{letters[0].id}"

    assert client.delete(path, headers=auth).status_code == 204
    assert client.get(path, headers=auth).status_code == 404
    assert client.delete(path, headers=auth).status_code == 404
