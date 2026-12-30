"""Every table model, imported here so Alembic sees them all."""

from app.models.message import Message, MessageStatus

__all__ = ["Message", "MessageStatus"]
