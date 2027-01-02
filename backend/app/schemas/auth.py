from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int  # seconds


class AdminOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    last_login_at: datetime | None


# The same rule as scripts/create_admin.py.
MIN_PASSWORD = 12


class AdminAccount(BaseModel):
    """An admin as the Admins tab lists them."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    active: bool
    created_at: datetime
    last_login_at: datetime | None


class AdminIn(BaseModel):
    email: EmailStr
    # A first password the new admin changes after signing in.
    password: str = Field(min_length=MIN_PASSWORD, max_length=200)


class AdminUpdate(BaseModel):
    active: bool


class PasswordChange(BaseModel):
    current_password: str = Field(max_length=200)
    new_password: str = Field(min_length=MIN_PASSWORD, max_length=200)
