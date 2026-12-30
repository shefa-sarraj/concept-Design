"""What the contact form may send, and what the API answers."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from app.models.message import MessageStatus

# The same services the site's form offers (CONTACT.topics in src/lib/content.js).
Service = Literal[
    "Interior design",
    "Exterior design",
    "Landscape design",
    "Architectural plans",
    "Commercial design",
    "Technical office services",
]


class MessageIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=30, pattern=r"^\+?[0-9 ()-]{6,30}$")
    service: Service
    message: str = Field(min_length=10, max_length=3000)
    lang: Literal["en", "ar"] = "en"

    @field_validator("phone", mode="before")
    @classmethod
    def empty_phone_is_none(cls, value: str | None) -> str | None:
        """The phone field is optional: an empty box means no phone."""
        if isinstance(value, str) and not value.strip():
            return None
        return value


class MessageReceipt(BaseModel):
    """The answer to a sent letter: enough to confirm it arrived, nothing more."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime


class MessageOut(BaseModel):
    """A letter as the admin sees it."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    phone: str | None
    service: str
    message: str = Field(validation_alias="body")
    lang: str
    status: MessageStatus
    created_at: datetime


class MessagePage(BaseModel):
    items: list[MessageOut]
    total: int
    page: int
    size: int


class MessageUpdate(BaseModel):
    status: MessageStatus
