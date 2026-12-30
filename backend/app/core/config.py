"""Settings, read from environment variables or backend/.env.

Nothing secret lives in the code: the database password comes from DATABASE_URL
and the key that signs admin tokens from JWT_SECRET.
"""

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://concept_design@localhost:5432/concept_design"
    test_database_url: str = (
        "postgresql+psycopg://concept_design@localhost:5432/concept_design_test"
    )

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


settings = Settings()
