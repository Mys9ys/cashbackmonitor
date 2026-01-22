from sqlalchemy import Column, Integer, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base import Base
from app.models.auth.user import User


class UserSelection(Base):
    __tablename__ = "user_selections"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)  # Foreign key to User model
    card_id = Column(Integer, ForeignKey("cards.id"), nullable=False)
    category_id = Column(Integer, ForeignKey("cashback_categories.id"), nullable=False)
    month = Column(Integer, nullable=False)  # 1-12
    year = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="user_selections")
    card = relationship("Card", back_populates="user_selections")
    category = relationship("CashbackCategory", back_populates="user_selections")

    # Ensure a user can't select the same category for the same card in the same month/year
    __table_args__ = (UniqueConstraint('user_id', 'card_id', 'category_id', 'month', 'year', name='_user_card_category_month_year_uc'),)

    def __str__(self):
        return f"{self.user.email}: {self.card.name} - {self.category.name} ({self.month}/{self.year})"