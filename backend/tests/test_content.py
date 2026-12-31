import json

import pytest
from sqlalchemy import func, select

from app.content_seed import SEED_FILE, seed_content
from app.models import Project, Service, Stat


@pytest.fixture
def seeded(db):
    """The test database, filled from the real seed file."""
    seed_content(db)
    return json.loads(SEED_FILE.read_text(encoding="utf-8"))


def test_projects_come_in_site_order_with_both_languages(client, seeded):
    response = client.get("/api/projects")

    assert response.status_code == 200
    projects = response.json()
    assert [p["slug"] for p in projects] == [p["slug"] for p in seeded["projects"]]
    assert projects[0] == {
        "slug": "luxury-villa",
        "tag": {"en": "Residential", "ar": "سكني"},
        "title": {"en": "Luxury villa", "ar": "فيلا فاخرة"},
        "text": seeded["projects"][0]["text"],
        "photo": "/redesign/villa.webp",
        "sketch": "/redesign/sk-villa.webp",
    }


def test_projects_can_be_filtered_by_tag(client, seeded):
    projects = client.get("/api/projects", params={"tag": "residential"}).json()

    expected = [p["slug"] for p in seeded["projects"] if p["tag"]["en"] == "Residential"]
    assert [p["slug"] for p in projects] == expected


def test_one_project_by_slug_and_a_missing_one(client, seeded):
    assert client.get("/api/projects/villa-garden").json()["title"]["en"] == "Villa garden"
    assert client.get("/api/projects/no-such-project").status_code == 404


def test_a_hidden_project_is_not_shown(client, db, seeded):
    db.scalars(select(Project).where(Project.slug == "villa-garden")).one().published = False
    db.commit()

    slugs = [p["slug"] for p in client.get("/api/projects").json()]

    assert "villa-garden" not in slugs
    assert client.get("/api/projects/villa-garden").status_code == 404


def test_services_carry_their_tags_in_both_languages(client, seeded):
    services = client.get("/api/services").json()

    assert len(services) == 6
    assert services[0]["tags"] == seeded["services"][0]["tags"]
    assert len(services[0]["tags"]["en"]) == len(services[0]["tags"]["ar"])


def test_stats_keep_their_number_and_suffix(client, seeded):
    stats = client.get("/api/stats").json()

    numbers = [(s["value"], s["suffix"]) for s in stats]
    assert numbers == [(200, "+"), (7, "+"), (98, "%"), (50, "+")]
    assert stats[2]["label"]["en"] == "Client satisfaction"


def test_content_may_be_cached_for_five_minutes(client, seeded):
    for path in ("/api/projects", "/api/services", "/api/stats"):
        assert client.get(path).headers["Cache-Control"] == "public, max-age=300"


def test_seeding_twice_updates_rows_instead_of_copying_them(db, seeded):
    seeded["projects"][0]["title"]["en"] = "Luxury villa, renamed"
    seed_content(db, seeded)

    assert db.scalar(select(func.count()).select_from(Project)) == len(seeded["projects"])
    assert db.scalar(select(func.count()).select_from(Service)) == len(seeded["services"])
    assert db.scalar(select(func.count()).select_from(Stat)) == len(seeded["stats"])
    first = db.scalars(select(Project).where(Project.slug == "luxury-villa")).one()
    assert first.title_en == "Luxury villa, renamed"


def test_empty_tables_give_empty_lists(client):
    assert client.get("/api/projects").json() == []
