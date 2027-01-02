"""Signing in to the admin."""

from datetime import UTC, datetime
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.auth import CurrentAdmin
from app.core.config import settings
from app.core.rate_limit import limit_logins
from app.core.security import DUMMY_HASH, create_token, hash_password, verify_password
from app.db import get_db
from app.models import Admin
from app.schemas.auth import AdminOut, PasswordChange, Token

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post(
    "/login",
    response_model=Token,
    dependencies=[Depends(limit_logins)],
    summary="Sign in with email (as username) and password",
)
def login(
    form: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Annotated[Session, Depends(get_db)],
) -> Token:
    email = form.username.strip().lower()
    admin = db.scalars(select(Admin).where(func.lower(Admin.email) == email)).first()

    # Check a password even when the email is unknown, so both take as long.
    valid = verify_password(form.password, admin.password_hash if admin else DUMMY_HASH)
    if admin is None or not valid or not admin.active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Wrong email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    admin.last_login_at = datetime.now(UTC)
    db.commit()
    return Token(access_token=create_token(admin.id), expires_in=settings.token_minutes * 60)


@router.get("/me", response_model=AdminOut, summary="The admin who is signed in")
def me(admin: CurrentAdmin) -> AdminOut:
    return admin


@router.post(
    "/password",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(limit_logins)],
    summary="Change your own password",
)
def change_password(
    change: PasswordChange, admin: CurrentAdmin, db: Annotated[Session, Depends(get_db)]
) -> Response:
    if not verify_password(change.current_password, admin.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Your current password is wrong."
        )
    admin.password_hash = hash_password(change.new_password)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
