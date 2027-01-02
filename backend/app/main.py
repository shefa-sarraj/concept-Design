"""The Concept Design API."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.config import settings
from app.routers import (
    admin_admins,
    admin_content,
    admin_messages,
    admin_uploads,
    auth,
    content,
    health,
    messages,
)
from app.storage import UPLOADS_DIR

app = FastAPI(
    title="Concept Design API",
    version="0.6.0",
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
app.include_router(admin_uploads.router)
app.include_router(admin_admins.router)

# On this computer the API serves uploaded images itself. Online they come
# from Neon Object Storage, and this folder is not used.
if settings.storage == "local":
    UPLOADS_DIR.mkdir(exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=UPLOADS_DIR), name="uploads")
