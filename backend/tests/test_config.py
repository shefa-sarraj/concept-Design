import pytest

from app.core.config import Settings

SECRET = "x" * 32


@pytest.mark.parametrize(
    "given",
    [
        "postgres://user:pw@db.example.com:5432/app",
        "postgresql://user:pw@db.example.com:5432/app",
        "postgresql+psycopg://user:pw@db.example.com:5432/app",
    ],
)
def test_database_url_names_the_driver(given):
    settings = Settings(database_url=given, jwt_secret=SECRET)
    assert settings.database_url == "postgresql+psycopg://user:pw@db.example.com:5432/app"


def test_cors_origins_from_a_json_list(monkeypatch):
    monkeypatch.setenv("CORS_ORIGINS", '["https://a.example", "https://b.example"]')
    assert Settings(jwt_secret=SECRET).cors_origins == ["https://a.example", "https://b.example"]
