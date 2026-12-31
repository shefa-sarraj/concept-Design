# The Concept Design API, ready to run on any host that runs containers.
#   docker build -t concept-design-api backend
#   docker run -p 8000:8000 --env-file backend/.env concept-design-api

# 1. Install the dependencies, exactly as uv.lock pins them, into /app/.venv.
FROM python:3.13-slim AS build
COPY --from=ghcr.io/astral-sh/uv:0.12 /uv /bin/uv
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy UV_PROJECT_ENVIRONMENT=/app/.venv
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

# 2. The image that runs: Python, the dependencies and the app. No uv, no tests.
FROM python:3.13-slim
ENV PATH=/app/.venv/bin:$PATH PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
RUN useradd --create-home --uid 1000 api
WORKDIR /app
COPY --from=build /app/.venv /app/.venv
COPY alembic.ini ./
COPY alembic ./alembic
COPY app ./app
COPY seed ./seed
COPY scripts ./scripts
# Only used when STORAGE=local; online, images go to Supabase Storage.
RUN mkdir uploads && chown api uploads
# Not root: if the app were ever broken into, it could not change the image.
USER api
EXPOSE 8000
CMD ["sh", "scripts/start.sh"]
