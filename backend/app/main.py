"""The Concept Design API."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routers import content, health, messages

app = FastAPI(
    title="Concept Design API",
    version="0.1.0",
    description="Contact messages and content for the Concept Design studio website.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(health.router)
app.include_router(messages.router)
app.include_router(content.router)
