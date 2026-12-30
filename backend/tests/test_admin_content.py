import pytest

from app.content_seed import seed_content

NEW_PROJECT = {
    "slug": "seaside-house",
    "tag": {"en": "Residential", "ar": "سكني"},
    "title": {"en": "Seaside house", "ar": "بيت على البحر"},
    "text": {"en": "A house by the sea.", "ar": "بيت قرب البحر."},
    "photo": "/redesign/villa.webp",
    "position": 10,
}


@pytest.fixture
def seeded(db):
    seed_content(db)


def test_a_new_project_is_added_and_shown_on_the_site(client, auth, seeded):
    response = client.post("/api/admin/projects", json=NEW_PROJECT, headers=auth)

    assert response.status_code == 201
    assert response.json()["title"] == NEW_PROJECT["title"]
    assert client.get("/api/projects").json()[-1]["slug"] == "seaside-house"


def test_a_slug_can_be_used_once(client, auth, seeded):
    response = client.post(
        "/api/admin/projects", json={**NEW_PROJECT, "slug": "luxury-villa"}, headers=auth
    )

    assert response.status_code == 409


@pytest.mark.parametrize(
    "change",
    [
        {"slug": "Has Spaces"},
        {"title": {"en": "Only English"}},
        {"title": {"en": "", "ar": "فارغ"}},
        {"colour": "gold"},
    ],
)
def test_a_bad_project_is_refused(client, auth, seeded, change):
    response = client.post("/api/admin/projects", json={**NEW_PROJECT, **change}, headers=auth)

    assert response.status_code == 422


def test_a_change_touches_only_the_fields_sent(client, auth, seeded):
    response = client.patch(
        "/api/admin/projects/luxury-villa",
        json={"title": {"en": "Grand villa", "ar": "فيلا كبيرة"}},
        headers=auth,
    )

    assert response.status_code == 200
    project = client.get("/api/projects/luxury-villa").json()
    assert project["title"] == {"en": "Grand villa", "ar": "فيلا كبيرة"}
    assert project["tag"]["en"] == "Residential"


def test_a_field_cannot_be_emptied_with_null(client, auth, seeded):
    response = client.patch("/api/admin/projects/luxury-villa", json={"photo": None}, headers=auth)

    assert response.status_code == 422


def test_a_hidden_project_stays_in_the_admin_only(client, auth, seeded):
    client.patch("/api/admin/projects/villa-garden", json={"published": False}, headers=auth)

    admin_slugs = [p["slug"] for p in client.get("/api/admin/projects", headers=auth).json()]
    site_slugs = [p["slug"] for p in client.get("/api/projects").json()]
    assert "villa-garden" in admin_slugs
    assert "villa-garden" not in site_slugs


def test_a_project_is_deleted(client, auth, seeded):
    assert client.delete("/api/admin/projects/modern-mosque", headers=auth).status_code == 204
    assert client.get("/api/projects/modern-mosque").status_code == 404
    assert client.delete("/api/admin/projects/modern-mosque", headers=auth).status_code == 404


def test_services_and_stats_are_edited_the_same_way(client, auth, seeded):
    service = client.patch(
        "/api/admin/services/interior-design",
        json={"tags": {"en": ["Villas"], "ar": ["فلل"]}},
        headers=auth,
    )
    stat = client.patch("/api/admin/stats/completed-projects", json={"value": 210}, headers=auth)

    assert service.json()["tags"] == {"en": ["Villas"], "ar": ["فلل"]}
    assert stat.json()["value"] == 210
    assert client.get("/api/stats").json()[0]["value"] == 210
