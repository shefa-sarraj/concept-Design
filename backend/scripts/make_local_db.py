"""Write the files for a local database: backend/.env and backend/db-setup.local.sql.

Run:   uv run python scripts/make_local_db.py
Then:  psql -U postgres -h localhost -f db-setup.local.sql

It makes (or updates) a database user with a random password, and the two
databases the API and its tests use, and a random JWT_SECRET for admin tokens.
Running it again is safe: it keeps what .env already has. Both files stay on
this computer (.gitignore leaves them out).
"""

import re
import secrets
from pathlib import Path

here = Path(__file__).resolve().parent.parent
env, sql = here / ".env", here / "db-setup.local.sql"
old = env.read_text() if env.exists() else ""

found = re.search(r"concept_design:([^@]+)@", old)
password = found.group(1) if found else secrets.token_urlsafe(24)
found = re.search(r"^JWT_SECRET=(.+)$", old, re.MULTILINE)
jwt_secret = found.group(1) if found else secrets.token_urlsafe(48)

url = f"postgresql+psycopg://concept_design:{password}@localhost:5432"
env.write_text(
    f"DATABASE_URL={url}/concept_design\n"
    f"TEST_DATABASE_URL={url}/concept_design_test\n"
    f"JWT_SECRET={jwt_secret}\n"
)

create_db = (
    "SELECT 'CREATE DATABASE {0} OWNER concept_design' "
    "WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '{0}')\\gexec\n"
)
sql.write_text(
    "SELECT 'CREATE ROLE concept_design' "
    "WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'concept_design')\\gexec\n"
    f"ALTER ROLE concept_design LOGIN PASSWORD '{password}';\n"
    + create_db.format("concept_design")
    + create_db.format("concept_design_test")
    + "\\echo Done: user concept_design and its two databases are ready.\n"
)
print(f"Wrote {env.name} and {sql.name}.")
