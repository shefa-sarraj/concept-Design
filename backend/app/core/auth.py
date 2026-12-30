"""The dependency that guards every admin endpoint."""

from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.security import read_token
from app.db import get_db
from app.models import Admin

# tokenUrl also gives Swagger its "Authorize" button.
oauth2 = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def current_admin(
    token: Annotated[str, Depends(oauth2)], db: Annotated[Session, Depends(get_db)]
) -> Admin:
    admin_id = read_token(token)
    admin = db.get(Admin, admin_id) if admin_id is not None else None
    if admin is None or not admin.active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return admin


CurrentAdmin = Annotated[Admin, Depends(current_admin)]
