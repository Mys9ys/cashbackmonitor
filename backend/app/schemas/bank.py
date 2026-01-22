from pydantic import BaseModel
from typing import Optional


class BankBase(BaseModel):
    name: str
    logo_url: Optional[str] = None
    is_active: bool = True


class BankCreate(BankBase):
    pass


class BankUpdate(BankBase):
    name: Optional[str] = None


class BankInDBBase(BankBase):
    id: int

    class Config:
        from_attributes = True

# Properties to return to client
class Bank(BankInDBBase):
    pass

# Properties stored in DB
class BankInDB(BankInDBBase):
    pass