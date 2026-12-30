"""A letter sent from the site's contact form."""

from datetime import datetime
from enum import StrEnum

from sqlalchemy import DateTime, Enum, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base


class MessageStatus(StrEnum):
    new = "new"
    read = "read"
    archived = "archived"


class Message(Base):
    __tablename__ = "messages"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(254))
    phone: Mapped[str | None] = mapped_column(String(30))
    service: Mapped[str] = mapped_column(String(60))
    body: Mapped[str] = mapped_column(Text)
    # The site's language when the letter was sent, so a reply can match it.
    lang: Mapped[str] = mapped_column(String(2))
    status: Mapped[MessageStatus] = mapped_column(
        Enum(MessageStatus, native_enum=False, length=10),
        default=MessageStatus.new,
        server_default=MessageStatus.new.value,
        index=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), index=True
    )
