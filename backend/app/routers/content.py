"""The site's content, read-only. Editing comes with the admin (phase 3)."""

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Project, Service, Stat
from app.schemas.content import ProjectOut, ServiceOut, StatOut

router = APIRouter(prefix="/api", tags=["content"])

Db = Annotated[Session, Depends(get_db)]

# Content changes rarely: browsers and CDNs may keep it for 5 minutes.
CACHE = "public, max-age=300"


def shown(model):
    """Published rows of a table, in site order."""
    return select(model).where(model.published).order_by(model.position, model.id)


@router.get("/projects", response_model=list[ProjectOut], summary="Projects shown on the site")
def list_projects(
    db: Db,
    response: Response,
    tag: Annotated[str | None, Query(description="English tag, e.g. Residential")] = None,
) -> list[Project]:
    query = shown(Project)
    if tag:
        query = query.where(Project.tag_en.ilike(tag))
    response.headers["Cache-Control"] = CACHE
    return list(db.scalars(query))


@router.get("/projects/{slug}", response_model=ProjectOut, summary="One project")
def get_project(slug: str, db: Db, response: Response) -> Project:
    project = db.scalars(shown(Project).where(Project.slug == slug)).first()
    if project is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Project not found.")
    response.headers["Cache-Control"] = CACHE
    return project


@router.get("/services", response_model=list[ServiceOut], summary="Services shown on the site")
def list_services(db: Db, response: Response) -> list[Service]:
    response.headers["Cache-Control"] = CACHE
    return list(db.scalars(shown(Service)))


@router.get("/stats", response_model=list[StatOut], summary="The numbers in Achievements")
def list_stats(db: Db, response: Response) -> list[Stat]:
    response.headers["Cache-Control"] = CACHE
    return list(db.scalars(shown(Stat)))
