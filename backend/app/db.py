"""Database connection and the session each request gets."""

from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.core.config import settings

# pool_pre_ping checks a pooled connection still works before using it,
# so a database restart does not break the next request.
engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    """Parent of every table model."""


def get_db() -> Iterator[Session]:
    """A session for one request, closed when the request ends."""
    with SessionLocal() as db:
        yield db
