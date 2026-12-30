"""Add an admin account, or set a new password for one.

Run:  uv run python scripts/create_admin.py you@example.com

It asks for the password twice and does not show it. Only its hash is saved.
"""

import sys
from getpass import getpass
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from sqlalchemy import func, select  # noqa: E402

from app.core.security import hash_password  # noqa: E402
from app.db import SessionLocal  # noqa: E402
from app.models import Admin  # noqa: E402

MIN_LENGTH = 12

if len(sys.argv) != 2 or "@" not in sys.argv[1]:
    raise SystemExit("Usage: uv run python scripts/create_admin.py you@example.com")
email = sys.argv[1].strip().lower()

password = getpass(f"Password for {email} (at least {MIN_LENGTH} characters): ")
if len(password) < MIN_LENGTH:
    raise SystemExit(f"Too short: use at least {MIN_LENGTH} characters.")
if getpass("Type it again: ") != password:
    raise SystemExit("The two passwords are not the same. Nothing was saved.")

with SessionLocal() as db:
    admin = db.scalars(select(Admin).where(func.lower(Admin.email) == email)).first()
    if admin is None:
        db.add(Admin(email=email, password_hash=hash_password(password)))
        done = f"Added admin {email}."
    else:
        admin.password_hash = hash_password(password)
        admin.active = True
        done = f"New password set for {email}."
    db.commit()
print(done)
