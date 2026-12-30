"""The Concept Design API."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routers import admin_content, admin_messages, auth, content, health, messages

app = FastAPI(
    title="Concept Design API",
    version="0.3.0",
    description=(
        "Contact messages and content for the Concept Design studio website. "
        "Admin routes need a token: sign in with **Authorize**."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(health.router)
app.include_router(messages.router)
app.include_router(content.router)
app.include_router(auth.router)
app.include_router(admin_messages.router)
for router in admin_content.routers:
    app.include_router(router)
