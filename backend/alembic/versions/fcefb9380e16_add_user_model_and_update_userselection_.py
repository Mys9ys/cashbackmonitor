"""Add User model and update UserSelection foreign key

Revision ID: fcefb9380e16
Revises: 6e5a1fa13a9a
Create Date: 2026-01-17 12:31:04.484705

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'fcefb9380e16'
down_revision: Union[str, Sequence[str], None] = '6e5a1fa13a9a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    # Create users table
    op.create_table(
        'users',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('email', sa.String(length=255), nullable=False),
        sa.Column('name', sa.String(length=100), nullable=False),
        sa.Column('hashed_password', sa.String(length=255), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False),
        sa.Column('is_superuser', sa.Boolean(), nullable=False),
        sa.Column('avatar_url', sa.String(length=500), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('email')
    )
    
    # Create index on email
    op.create_index(op.f('ix_users_email'), 'users', ['email'], unique=True)
    
    # Add user_id column to user_selections table
    op.add_column('user_selections', sa.Column('user_id', sa.Integer(), nullable=False))
    
    # Create foreign key constraint
    op.create_foreign_key(
        'fk_user_selections_user_id_users', 
        'user_selections', 
        'users', 
        ['user_id'], 
        ['id']
    )
    
    # Create index on user_id
    op.create_index(op.f('ix_user_selections_user_id'), 'user_selections', ['user_id'])


def downgrade() -> None:
    """Downgrade schema."""
    # Drop foreign key constraint
    op.drop_constraint('fk_user_selections_user_id_users', 'user_selections', type_='foreignkey')
    
    # Drop index
    op.drop_index(op.f('ix_user_selections_user_id'), table_name='user_selections')
    
    # Drop column
    op.drop_column('user_selections', 'user_id')
    
    # Drop users table
    op.drop_table('users')
