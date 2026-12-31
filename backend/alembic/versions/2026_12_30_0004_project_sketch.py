"""Give each project a sketch, shown beside its photo.

Revision ID: 0004
Revises: 0003
Create Date: 2026-12-30 16:42:08.197647

"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "0004"
down_revision: str | Sequence[str] | None = "0003"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.add_column(
        "projects", sa.Column("sketch", sa.String(length=300), server_default="", nullable=False)
    )


def downgrade() -> None:
    op.drop_column("projects", "sketch")
