"""The site's content: projects, services and the numbers in Achievements.

Every piece of text has an English and an Arabic column, both required, so a
project can never reach the site with one language missing.
"""

from datetime import datetime

from sqlalchemy import Boolean, DateTime, Integer, String, Text, func, true
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base


class ContentMixin:
    """Columns every content table shares."""

    id: Mapped[int] = mapped_column(primary_key=True)
    # A stable name for the row in URLs and in the seed file, e.g. "luxury-villa".
    slug: Mapped[str] = mapped_column(String(80), unique=True)
    # The order on the site: lower comes first.
    position: Mapped[int] = mapped_column(Integer, default=0, server_default="0")
    # Hidden rows stay in the database but are not shown on the site.
    published: Mapped[bool] = mapped_column(Boolean, default=True, server_default=true())
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )


class Project(ContentMixin, Base):
    __tablename__ = "projects"

    tag_en: Mapped[str] = mapped_column(String(40))
    tag_ar: Mapped[str] = mapped_column(String(40))
    title_en: Mapped[str] = mapped_column(String(120))
    title_ar: Mapped[str] = mapped_column(String(120))
    text_en: Mapped[str] = mapped_column(Text)
    text_ar: Mapped[str] = mapped_column(Text)
    photo: Mapped[str] = mapped_column(String(300))
    sketch: Mapped[str] = mapped_column(String(300), default="", server_default="")


class Service(ContentMixin, Base):
    __tablename__ = "services"

    title_en: Mapped[str] = mapped_column(String(120))
    title_ar: Mapped[str] = mapped_column(String(120))
    text_en: Mapped[str] = mapped_column(Text)
    text_ar: Mapped[str] = mapped_column(Text)
    tags_en: Mapped[list[str]] = mapped_column(ARRAY(String(60)))
    tags_ar: Mapped[list[str]] = mapped_column(ARRAY(String(60)))
    photo: Mapped[str] = mapped_column(String(300))
    sketch: Mapped[str] = mapped_column(String(300))


class Stat(ContentMixin, Base):
    __tablename__ = "stats"

    value: Mapped[int] = mapped_column(Integer)
    # Shown after the number, e.g. "+" or "%".
    suffix: Mapped[str] = mapped_column(String(4), default="", server_default="")
    label_en: Mapped[str] = mapped_column(String(80))
    label_ar: Mapped[str] = mapped_column(String(80))
    text_en: Mapped[str] = mapped_column(Text)
    text_ar: Mapped[str] = mapped_column(Text)
