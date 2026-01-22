"""Add User model and update UserSelection foreign key

Revision ID: c12a387fd8c0
Revises: fcefb9380e16
Create Date: 2026-01-18 22:52:47.217245

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c12a387fd8c0'
down_revision: Union[str, Sequence[str], None] = 'fcefb9380e16'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
