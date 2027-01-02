"""Settings, read from environment variables or backend/.env.

Nothing secret lives in the code: the database password comes from DATABASE_URL
and the key that signs admin tokens from JWT_SECRET.
"""

from typing import Literal

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://concept_design@localhost:5432/concept_design"
    test_database_url: str = (
        "postgresql+psycopg://concept_design@localhost:5432/concept_design_test"
    )

    @field_validator("database_url", "test_database_url")
    @classmethod
    def use_psycopg(cls, url: str) -> str:
        """Hosts give postgres://... or postgresql://...; SQLAlchemy needs the driver named."""
        for prefix in ("postgres://", "postgresql://"):
            if url.startswith(prefix):
                return "postgresql+psycopg://" + url.removeprefix(prefix)
        return url

    # Sites allowed to call the API from a browser.
    cors_origins: list[str] = [
        "http://localhost:5173",
        "http://localhost:4173",
        "https://concept-design-wheat.vercel.app",
    ]

    # Contact messages one visitor may send per hour.
    messages_per_hour: int = 5

    # The key that signs admin tokens. No default: the API will not start without one.
    jwt_secret: str = Field(min_length=32)
    # How long an admin stays signed in.
    token_minutes: int = 60
    # Wrong sign-ins one visitor may try in 15 minutes.
    logins_per_15_minutes: int = 10

    # Where uploaded images go: "local" (backend/uploads, for this computer)
    # or "s3" (any S3-compatible store; online this is Neon Object Storage).
    storage: Literal["local", "s3"] = "local"
    # The address images are served from. Local: this API's own address.
    # Neon: the branch storage endpoint, then /<bucket>, e.g.
    # https://br-....storage.c-2.eu-central-1.aws.neon.tech/concept-design
    public_files_url: str = "http://localhost:8000/uploads"
    s3_endpoint_url: str | None = None
    s3_region: str = "us-east-1"
    s3_bucket: str = "concept-design"
    s3_access_key: str | None = None
    s3_secret_key: str | None = None

    # Uploads larger than this are refused before they are read.
    max_upload_mb: int = 8
    # Wider images are scaled down to this width.
    max_image_width: int = 2400


settings = Settings()
