"""Settings, read from environment variables or backend/.env.

Nothing secret lives in the code: the database password comes from DATABASE_URL.
"""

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


settings = Settings()
