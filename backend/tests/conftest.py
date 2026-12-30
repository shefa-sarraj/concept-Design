"""Tests run against a real PostgreSQL database (TEST_DATABASE_URL), not a fake.

The tables are made once. Each test runs inside a transaction that is rolled
back afterwards, so every test starts with an empty database.
"""

from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

import app.models  # noqa: F401
from app.core.config import settings
from app.core.rate_limit import login_limiter, message_limiter
from app.core.security import create_token, hash_password
from app.db import Base, get_db
from app.main import app
from app.models import Admin

engine = create_engine(settings.test_database_url)


@pytest.fixture(scope="session", autouse=True)
def tables() -> Iterator[None]:
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    yield
    Base.metadata.drop_all(engine)


@pytest.fixture
def db() -> Iterator[Session]:
    with engine.connect() as connection:
        transaction = connection.begin()
        # The app's own commits become savepoints inside this transaction.
        session = Session(bind=connection, join_transaction_mode="create_savepoint")
        try:
            yield session
        finally:
            session.close()
            transaction.rollback()


@pytest.fixture
def client(db: Session) -> Iterator[TestClient]:
    app.dependency_overrides[get_db] = lambda: db
    message_limiter.reset()
    login_limiter.reset()
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


ADMIN_EMAIL = "admin@example.com"
ADMIN_PASSWORD = "a test password, only for tests"


@pytest.fixture
def admin(db: Session) -> Admin:
    account = Admin(email=ADMIN_EMAIL, password_hash=hash_password(ADMIN_PASSWORD))
    db.add(account)
    db.commit()
    return account


@pytest.fixture
def auth(admin: Admin) -> dict[str, str]:
    """Headers that sign a request in as the test admin."""
    return {"Authorization": f"Bearer {create_token(admin.id)}"}
