"""The admins themselves: who can sign in to the admin.

Every admin can add another or turn one off. Turning off keeps the account
(and can be undone) instead of deleting it. No one can turn themselves off:
the one asking is always active, so at least one admin can always sign in.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.auth import CurrentAdmin, current_admin
from app.core.security import hash_password
from app.db import get_db
from app.models import Admin
from app.schemas.auth import AdminAccount, AdminIn, AdminUpdate

router = APIRouter(
    prefix="/api/admin/admins",
    tags=["admin: admins"],
    dependencies=[Depends(current_admin)],
)

Db = Annotated[Session, Depends(get_db)]


@router.get("", response_model=list[AdminAccount], summary="Every admin, oldest first")
def list_admins(db: Db) -> list[Admin]:
    return list(db.scalars(select(Admin).order_by(Admin.created_at, Admin.id)))


@router.post(
    "",
    response_model=AdminAccount,
    status_code=status.HTTP_201_CREATED,
    summary="Add an admin with a first password",
)
def add_admin(new: AdminIn, db: Db) -> Admin:
    email = new.email.strip().lower()
    if db.scalars(select(Admin).where(func.lower(Admin.email) == email)).first():
        raise HTTPException(
            status.HTTP_409_CONFLICT,
            detail="This email is already an admin. If it is turned off, turn it back on.",
        )
    admin = Admin(email=email, password_hash=hash_password(new.password))
    db.add(admin)
    db.commit()
    return admin


@router.patch("/{admin_id}", response_model=AdminAccount, summary="Turn an admin off or on")
def update_admin(admin_id: int, change: AdminUpdate, db: Db, me: CurrentAdmin) -> Admin:
    admin = db.get(Admin, admin_id)
    if admin is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Admin not found.")
    if not change.active and admin.id == me.id:
        raise HTTPException(status.HTTP_409_CONFLICT, detail="You can't turn off your own account.")
    admin.active = change.active
    db.commit()
    return admin
