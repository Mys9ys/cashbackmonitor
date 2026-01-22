from pydantic import BaseModel
from typing import Optional


class CashbackCategoryBase(BaseModel):
    name: str
    description: Optional[str] = None
    icon_url: Optional[str] = None
    is_active: bool = True


class CashbackCategoryCreate(CashbackCategoryBase):
    pass


class CashbackCategoryUpdate(CashbackCategoryBase):
    name: Optional[str] = None


class CashbackCategoryInDBBase(CashbackCategoryBase):
    id: int

    class Config:
        from_attributes = True

# Properties to return to client
class CashbackCategory(CashbackCategoryInDBBase):
    pass

# Properties stored in DB
class CashbackCategoryInDB(CashbackCategoryInDBBase):
    pass