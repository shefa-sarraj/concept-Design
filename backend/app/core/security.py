"""Passwords and sign-in tokens.

Passwords are hashed with Argon2, which is slow on purpose so a stolen hash is
hard to guess from. Tokens are JWTs signed with JWT_SECRET: the API can check
one without a database lookup, and it stops working when it expires.
"""

from datetime import UTC, datetime, timedelta

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerificationError

from app.core.config import settings

ALGORITHM = "HS256"
hasher = PasswordHasher()

# Checked when the email is unknown, so a wrong email takes as long as a wrong
# password and the timing does not tell which emails have an account.
DUMMY_HASH = hasher.hash("not a real password")


def hash_password(password: str) -> str:
    return hasher.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return hasher.verify(password_hash, password)
    except (VerificationError, InvalidHashError):
        return False


def create_token(admin_id: int, minutes: int | None = None) -> str:
    now = datetime.now(UTC)
    payload = {
        "sub": str(admin_id),
        "iat": now,
        "exp": now + timedelta(minutes=minutes or settings.token_minutes),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=ALGORITHM)


def read_token(token: str) -> int | None:
    """The admin id in a valid token, or None if it is forged, broken or expired."""
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=[ALGORITHM])
        return int(payload["sub"])
    except (jwt.PyJWTError, KeyError, ValueError):
        return None
