"""The admin's editing of projects, services and stats.

The three work the same way, so one function makes the routes for each:
list (hidden rows too), add, change and delete, by slug.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.auth import current_admin
from app.db import Base, get_db
from app.models import Project, Service, Stat
from app.schemas.content import (
    ProjectAdminOut,
    ProjectIn,
    ProjectUpdate,
    ServiceAdminOut,
    ServiceIn,
    ServiceUpdate,
    StatAdminOut,
    StatIn,
    StatUpdate,
    to_columns,
)

Db = Annotated[Session, Depends(get_db)]


def content_routes(
    name: str,
    model: type[Base],
    create_schema: type[BaseModel],
    update_schema: type[BaseModel],
    out_schema: type[BaseModel],
) -> APIRouter:
    router = APIRouter(
        prefix=f"/api/admin/{name}",
        tags=[f"admin: {name}"],
        dependencies=[Depends(current_admin)],
    )
    one = name.removesuffix("s")

    def find(db: Session, slug: str):
        row = db.scalars(select(model).where(model.slug == slug)).first()
        if row is None:
            raise HTTPException(status.HTTP_404_NOT_FOUND, detail=f"No {one} '{slug}'.")
        return row

    def save(db: Session, row) -> None:
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise HTTPException(
                status.HTTP_409_CONFLICT, detail=f"Another {one} has slug '{row.slug}'."
            ) from None
        db.refresh(row)

    @router.get("", response_model=list[out_schema], summary=f"All {name}, hidden ones too")
    def list_rows(db: Db):
        return list(db.scalars(select(model).order_by(model.position, model.id)))

    @router.post(
        "", response_model=out_schema, status_code=status.HTTP_201_CREATED, summary=f"Add a {one}"
    )
    def create_row(data: create_schema, db: Db):  # type: ignore[valid-type]
        row = model(**to_columns(data.model_dump()))
        db.add(row)
        save(db, row)
        return row

    @router.patch("/{slug}", response_model=out_schema, summary=f"Change a {one}")
    def update_row(slug: str, data: update_schema, db: Db):  # type: ignore[valid-type]
        row = find(db, slug)
        for column, value in to_columns(data.model_dump(exclude_unset=True)).items():
            setattr(row, column, value)
        save(db, row)
        return row

    @router.delete("/{slug}", status_code=status.HTTP_204_NO_CONTENT, summary=f"Delete a {one}")
    def delete_row(slug: str, db: Db) -> Response:
        db.delete(find(db, slug))
        db.commit()
        return Response(status_code=status.HTTP_204_NO_CONTENT)

    return router


routers = [
    content_routes("projects", Project, ProjectIn, ProjectUpdate, ProjectAdminOut),
    content_routes("services", Service, ServiceIn, ServiceUpdate, ServiceAdminOut),
    content_routes("stats", Stat, StatIn, StatUpdate, StatAdminOut),
]
