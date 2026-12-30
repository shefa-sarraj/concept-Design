"""What the content endpoints return.

Each text comes as {"en": ..., "ar": ...}. The site switches language without
reloading, so it gets both at once and shows the one the visitor chose.
"""

from typing import Any

from pydantic import BaseModel, model_validator


class Localized[T](BaseModel):
    en: T
    ar: T


class LocalizedOut(BaseModel):
    """Builds each Localized field from the model's <name>_en and <name>_ar columns."""

    @model_validator(mode="before")
    @classmethod
    def pair_languages(cls, row: Any) -> Any:
        if isinstance(row, dict):
            return row
        data = {}
        for name in cls.model_fields:
            if hasattr(row, f"{name}_en"):
                data[name] = {"en": getattr(row, f"{name}_en"), "ar": getattr(row, f"{name}_ar")}
            else:
                data[name] = getattr(row, name)
        return data


class ProjectOut(LocalizedOut):
    slug: str
    tag: Localized[str]
    title: Localized[str]
    text: Localized[str]
    photo: str


class ServiceOut(LocalizedOut):
    slug: str
    title: Localized[str]
    text: Localized[str]
    tags: Localized[list[str]]
    photo: str
    sketch: str


class StatOut(LocalizedOut):
    slug: str
    value: int
    suffix: str
    label: Localized[str]
    text: Localized[str]
