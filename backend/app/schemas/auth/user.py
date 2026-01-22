from pydantic import BaseModel, EmailStr, validator
from typing import Optional


class UserBase(BaseModel):
    email: EmailStr
    name: str
    is_active: bool = True
    is_superuser: bool = False
    avatar_url: Optional[str] = None


class UserCreate(UserBase):
    password: str
    
    @validator('password')
    def password_must_be_strong(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters long')
        return v


class UserUpdate(UserBase):
    password: Optional[str] = None


class UserInDBBase(UserBase):
    id: int

    class Config:
        from_attributes = True

# Properties to return to client
class User(UserInDBBase):
    pass

# Properties stored in DB
class UserInDB(UserInDBBase):
    hashed_password: str