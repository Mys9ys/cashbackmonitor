from app.db.session import engine
from app.db import Base
from app.models import bank, card, cashback_category, user_selection


def init_db():
    """
    Initialize the database by creating all tables.
    """
    Base.metadata.create_all(bind=engine)