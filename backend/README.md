# Concept Design API

The backend of the Concept Design website, written with FastAPI and PostgreSQL.
It saves the letters sent from the site's contact form, and serves the site's
projects, services and numbers in English and Arabic. The admin comes next.

## Endpoints

| Method | Path                   | What it does                                                  |
| ------ | ---------------------- | ------------------------------------------------------------- |
| GET    | `/api/health`          | Is the API up, and can it reach the database?                 |
| POST   | `/api/messages`        | Saves a letter from the contact form. 5 per visitor per hour. |
| GET    | `/api/projects`        | Projects shown on the site; `?tag=Residential` filters.       |
| GET    | `/api/projects/{slug}` | One project, e.g. `/api/projects/luxury-villa`.               |
| GET    | `/api/services`        | The six services, with their tags.                            |
| GET    | `/api/stats`           | The numbers in Achievements.                                  |

Every text comes in both languages, as `{"en": "...", "ar": "..."}`, because the
site switches language without reloading.

The full, live documentation is at `/docs` (Swagger) once the API runs.

## Run it on your computer

You need Python 3.13, [uv](https://docs.astral.sh/uv/) and PostgreSQL.

```powershell
cd backend
uv sync
uv run python scripts/make_local_db.py      # writes .env with a new database password
psql -U postgres -h localhost -f db-setup.local.sql
uv run alembic upgrade head                 # makes the tables
uv run python scripts/seed_content.py       # fills them with the site's content
uv run uvicorn app.main:app --reload        # http://localhost:8000/docs
```

## Tests

The tests run against a real PostgreSQL database (`concept_design_test`); each
test is rolled back, so they never leave data behind.

```powershell
uv run pytest
uv run ruff check .
```

## Layout

```
app/
├── main.py          the app, CORS and routers
├── db.py            database connection, one session per request
├── core/            settings, rate limit
├── models/          database tables (SQLAlchemy)
├── schemas/         what requests may send and responses return (Pydantic)
└── routers/         the endpoints
alembic/             database migrations
tests/
seed/                site_content.json: the site's content, both languages
scripts/             make_local_db.py, seed_content.py, export_site_content.mjs
```

## Where the content comes from

`seed/site_content.json` is made from the site's own text (`src/lib/content.js`
and its Arabic in `src/lib/ar.js`) by `node backend/scripts/export_site_content.mjs`.
Seeding matches rows by slug, so it can run again: it updates, never duplicates.
