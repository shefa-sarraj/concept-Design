"""Loads seed/site_content.json into the content tables.

Rows are matched by slug: a new slug is added, an existing one is updated.
So running it again after the file changes brings the database in line,
and never makes duplicates. Rows not in the file are left alone.
"""

import json
from pathlib import Path
from typing import Any

from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from app.models import Project, Service, Stat

SEED_FILE = Path(__file__).resolve().parent.parent / "seed" / "site_content.json"


def _flatten(item: dict[str, Any]) -> dict[str, Any]:
    """{"title": {"en": a, "ar": b}} -> {"title_en": a, "title_ar": b}."""
    row: dict[str, Any] = {}
    for key, value in item.items():
        if isinstance(value, dict) and set(value) == {"en", "ar"}:
            row[f"{key}_en"], row[f"{key}_ar"] = value["en"], value["ar"]
        else:
            row[key] = value
    return row


def seed_content(db: Session, content: dict[str, list[dict[str, Any]]] | None = None) -> dict:
    if content is None:
        content = json.loads(SEED_FILE.read_text(encoding="utf-8"))

    counts = {}
    for key, model in (("projects", Project), ("services", Service), ("stats", Stat)):
        rows = [_flatten(item) | {"position": i} for i, item in enumerate(content[key])]
        if rows:
            statement = insert(model).values(rows)
            columns = {c: statement.excluded[c] for c in rows[0] if c != "slug"}
            db.execute(statement.on_conflict_do_update(index_elements=["slug"], set_=columns))
        counts[key] = len(rows)
    db.commit()
    return counts
