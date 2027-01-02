# Concept Design API

The backend of the Concept Design website, written with FastAPI and PostgreSQL.
It saves the letters sent from the site's contact form, serves the site's
projects, services and numbers in English and Arabic, and lets a signed-in
admin read the letters, edit the content and upload images, all from the site's
own `/admin` page.

## Endpoints

For the site, open to everyone:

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

For the admin, with a token:

| Method             | Path                                        | What it does                                              |
| ------------------ | ------------------------------------------- | --------------------------------------------------------- |
| POST               | `/api/auth/login`                           | Email and password in, a token out. 10 tries per 15 min.  |
| GET                | `/api/auth/me`                              | The admin who is signed in.                               |
| POST               | `/api/auth/password`                        | Change your own password; needs the current one.          |
| GET, POST          | `/api/admin/admins`                         | Every admin, or add one with a first password.            |
| PATCH              | `/api/admin/admins/{id}`                    | Turn an admin off or on. You can't turn yourself off.     |
| GET                | `/api/admin/messages`                       | Letters, newest first; `?status=new`, `?page=`, `?size=`. |
| GET, PATCH, DELETE | `/api/admin/messages/{id}`                  | Read one, mark it `read`/`archived`, or delete it.        |
| GET, POST          | `/api/admin/projects`                       | All projects (hidden ones too), or add one.               |
| PATCH, DELETE      | `/api/admin/projects/{slug}`                | Change only the fields sent, or delete.                   |
|                    | `/api/admin/services`, `/stats`             | The same, for services and stats.                         |
| POST               | `/api/admin/uploads/{projects or services}` | Upload an image; returns its URL.                         |
| DELETE             | `/api/admin/uploads/{folder}/{name}.webp`   | Delete an uploaded image.                                 |

The full, live documentation is at `/docs` (Swagger) once the API runs. Press
**Authorize** there and sign in to try the admin routes.

## How signing in works

- Passwords are never stored, only their Argon2 hash.
- A right sign-in returns a JWT, signed with `JWT_SECRET`, that lasts 60 minutes.
  Every admin route checks it, and that the account is still active.
- A wrong email and a wrong password get the same answer and take as long, so
  the API does not tell which emails have an account.
- Any admin can add another, or turn one off in the Admins tab. Turning off locks
  them out at once and keeps the account, so it can be turned back on. No one can
  turn themselves off, so there is always someone who can sign in.

## How image uploads work

- The bytes are checked, not the file name: only real JPEG, PNG and WebP images
  are taken (else 415), up to 8 MB (else 413).
- Each image is saved as a new WebP, at most 2400 px wide. That also drops
  hidden data such as the GPS place in a phone photo's EXIF.
- Every upload gets a random name, so names never clash.
- `STORAGE=local` (the default) saves to `backend/uploads/` and the API serves it
  at `/uploads`. Online, `STORAGE=s3` saves to Neon Object Storage through its S3
  protocol (`S3_ENDPOINT_URL`, `S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`,
  `PUBLIC_FILES_URL`), since free hosts wipe their disk on every restart.

## Run it on your computer

You need Python 3.13, [uv](https://docs.astral.sh/uv/) and PostgreSQL.

```powershell
cd backend
uv sync
uv run python scripts/make_local_db.py      # writes .env: database password, JWT_SECRET
psql -U postgres -h localhost -f db-setup.local.sql
uv run alembic upgrade head                 # makes the tables
uv run python scripts/seed_content.py       # fills them with the site's content
uv run python scripts/create_admin.py you@example.com   # asks for a password
uv run uvicorn app.main:app --reload        # http://localhost:8000/docs
```

## Run it in Docker

```powershell
docker build -t concept-design-api backend
docker run -p 8000:8000 --env-file backend/.env concept-design-api
```

On start it brings the tables up to date (`alembic upgrade head`), then serves on
`$PORT` (8000 by default). It trusts the host's proxy for the visitor's address, so
rate limits count each visitor. It never seeds the content, since that would undo
the admin's edits: run `python scripts/seed_content.py` once, by hand, on a new database.

Every push runs [CI](../.github/workflows/ci.yml): the site's lint and build, the
API's lint, migrations and tests against PostgreSQL, and the image built and started.

## How the site uses it

The site (the React app in the repository's root) talks to the API only when it is
built with `VITE_API_URL`, the API's address. Without it, the site works exactly as
before: its own built-in content, and letters through WhatsApp.

- **Content.** The site shows its built-in projects, services and numbers at once,
  then asks the API. What is published there replaces them when it arrives. If the
  API is asleep or down, the built-in content simply stays. The laptop page is drawn
  for 6 projects, 6 services and 4 numbers, so a list with fewer published keeps the
  built-in one; phones show all.
- **Letters.** "Seal and send" saves the letter in the inbox. If the API refuses a
  field, that field is highlighted. If the API cannot be reached, the letter stays
  in the form and a button sends it on WhatsApp instead, already written.
- **Admin.** `/admin` is the studio's page: sign in, read and archive letters, and
  edit the content in both languages, with photo uploads. Visitors never download it.

To try it all on your computer, with the API running:

```powershell
npm run dev -- --mode api    # from the repository's root; reads .env.api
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
├── content_seed.py  loads seed/site_content.json
├── images.py        checks an upload and makes it a WebP
├── storage.py       where uploads go: a local folder or S3 (Neon)
├── core/            settings, rate limits, passwords and tokens, the admin guard
├── models/          database tables (SQLAlchemy)
├── schemas/         what requests may send and responses return (Pydantic)
└── routers/         the endpoints
alembic/             database migrations
tests/
seed/                site_content.json: the site's content, both languages
scripts/             make_local_db.py, seed_content.py, create_admin.py,
                     export_site_content.mjs
```

## Where the content comes from

`seed/site_content.json` is made from the site's own text (`src/lib/content.js`
and its Arabic in `src/lib/ar.js`) by `node backend/scripts/export_site_content.mjs`.
Seeding matches rows by slug, so it can run again: it updates, never duplicates.
