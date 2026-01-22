from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class UserSelectionBase(BaseModel):
    user_id: str
    card_id: int
    category_id: int
    month: int
    year: int


class UserSelectionCreate(UserSelectionBase):
    pass


class UserSelectionUpdate(BaseModel):
    month: Optional[int] = None
    year: Optional[int] = None


class UserSelectionInDBBase(UserSelectionBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Properties to return to client
class UserSelection(UserSelectionInDBBase):
    card_name: str
    bank_name: str
    category_name: str

    class Config:
        from_attributes = True

# Properties stored in DB
class UserSelectionInDB(UserSelectionInDBBase):
    pass