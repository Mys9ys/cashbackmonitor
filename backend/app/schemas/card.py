from pydantic import BaseModel
from typing import Optional


class CardBase(BaseModel):
    name: str
    description: Optional[str] = None
    cashback_rate: Optional[str] = None
    bank_id: int
    is_active: bool = True


class CardCreate(CardBase):
    pass


class CardUpdate(CardBase):
    name: Optional[str] = None
    bank_id: Optional[int] = None


class CardInDBBase(CardBase):
    id: int

    class Config:
        from_attributes = True

# Properties to return to client
class Card(CardInDBBase):
    bank_name: Optional[str] = None

    class Config:
        from_attributes = True

# Properties stored in DB
class CardInDB(CardInDBBase):
    pass