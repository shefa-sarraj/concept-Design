"""Fill the content tables from seed/site_content.json.

Run:  uv run python scripts/seed_content.py
(To refresh the JSON from the site first: node backend/scripts/export_site_content.mjs)
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.content_seed import seed_content  # noqa: E402
from app.db import SessionLocal  # noqa: E402

with SessionLocal() as db:
    counts = seed_content(db)
print(", ".join(f"{n} {name}" for name, n in counts.items()))
