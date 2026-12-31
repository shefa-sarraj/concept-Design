"""What the content endpoints take and return.

Each text comes as {"en": ..., "ar": ...}. The site switches language without
reloading, so it gets both at once and shows the one the visitor chose. In the
database each language is its own column: title -> title_en and title_ar.
"""

from datetime import datetime
from typing import Annotated, Any

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    StringConstraints,
    create_model,
    model_validator,
)

Slug = Annotated[str, StringConstraints(pattern=r"^[a-z0-9]+(-[a-z0-9]+)*$", max_length=80)]
Text = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
Path = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=300)]


class Localized[T](BaseModel):
    en: T
    ar: T


def to_columns(data: dict[str, Any]) -> dict[str, Any]:
    """{"title": {"en": a, "ar": b}} -> {"title_en": a, "title_ar": b}."""
    row: dict[str, Any] = {}
    for key, value in data.items():
        if isinstance(value, dict) and set(value) == {"en", "ar"}:
            row[f"{key}_en"], row[f"{key}_ar"] = value["en"], value["ar"]
        else:
            row[key] = value
    return row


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


# ----- what the site reads -----


class ProjectOut(LocalizedOut):
    slug: str
    tag: Localized[str]
    title: Localized[str]
    text: Localized[str]
    photo: str
    sketch: str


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


# ----- what the admin sends and reads -----


class Placement(BaseModel):
    """Fields every content row has besides its text."""

    model_config = ConfigDict(extra="forbid")

    slug: Slug
    position: int = Field(default=0, ge=0)
    published: bool = True


class ProjectIn(Placement):
    tag: Localized[Text]
    title: Localized[Text]
    text: Localized[Text]
    photo: Path
    # The drawing shown beside the photo; empty if there is none.
    sketch: Annotated[str, StringConstraints(strip_whitespace=True, max_length=300)] = ""


class ServiceIn(Placement):
    title: Localized[Text]
    text: Localized[Text]
    tags: Localized[list[Text]]
    photo: Path
    sketch: Path


class StatIn(Placement):
    value: int = Field(ge=0)
    suffix: Annotated[str, StringConstraints(max_length=4)] = ""
    label: Localized[Text]
    text: Localized[Text]


class PatchBase(BaseModel):
    """For PATCH: only the fields sent are changed. A field may be left out, not sent empty."""

    model_config = ConfigDict(extra="forbid")

    @model_validator(mode="after")
    def no_nulls(self):
        empty = [name for name in self.model_fields_set if getattr(self, name) is None]
        if empty:
            raise ValueError(f"Leave out a field to keep it, do not send null: {', '.join(empty)}")
        return self


def partial(model: type[BaseModel]) -> type[BaseModel]:
    """The same fields as model, all optional."""
    fields = {name: (info.annotation | None, None) for name, info in model.model_fields.items()}
    return create_model(f"{model.__name__.removesuffix('In')}Update", __base__=PatchBase, **fields)


ProjectUpdate = partial(ProjectIn)
ServiceUpdate = partial(ServiceIn)
StatUpdate = partial(StatIn)


class AdminFields(BaseModel):
    id: int
    position: int
    published: bool
    updated_at: datetime


class ProjectAdminOut(ProjectOut, AdminFields):
    pass


class ServiceAdminOut(ServiceOut, AdminFields):
    pass


class StatAdminOut(StatOut, AdminFields):
    pass
