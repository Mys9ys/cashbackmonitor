from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.session import SessionLocal
from app.models.bank import Bank
from app.schemas.bank import Bank, BankCreate, BankUpdate

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[Bank])
def get_banks(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db)
):
    """
    Retrieve banks.
    """
    banks = db.query(Bank).filter(Bank.is_active == True).offset(skip).limit(limit).all()
    return banks

@router.get("/{bank_id}", response_model=Bank)
def get_bank(
    bank_id: int, 
    db: Session = Depends(get_db)
):
    """
    Get bank by ID.
    """
    bank = db.query(Bank).filter(Bank.id == bank_id, Bank.is_active == True).first()
    if not bank:
        raise HTTPException(status_code=404, detail="Bank not found")
    return bank

@router.post("/", response_model=Bank, status_code=status.HTTP_201_CREATED)
def create_bank(
    bank_in: BankCreate, 
    db: Session = Depends(get_db)
):
    """
    Create new bank.
    """
    # Check if bank with same name already exists
    existing_bank = db.query(Bank).filter(Bank.name == bank_in.name, Bank.is_active == True).first()
    if existing_bank:
        raise HTTPException(
            status_code=400,
            detail="Bank with this name already exists"
        )
    
    bank = Bank(**bank_in.dict())
    db.add(bank)
    db.commit()
    db.refresh(bank)
    return bank

@router.put("/{bank_id}", response_model=Bank)
def update_bank(
    bank_id: int, 
    bank_in: BankUpdate, 
    db: Session = Depends(get_db)
):
    """
    Update a bank.
    """
    bank = db.query(Bank).filter(Bank.id == bank_id, Bank.is_active == True).first()
    if not bank:
        raise HTTPException(status_code=404, detail="Bank not found")
    
    # Check if name is being updated and if it already exists
    if bank_in.name and bank_in.name != bank.name:
        existing_bank = db.query(Bank).filter(Bank.name == bank_in.name, Bank.is_active == True).first()
        if existing_bank:
            raise HTTPException(
                status_code=400,
                detail="Bank with this name already exists"
            )
    
    for field, value in bank_in.dict(exclude_unset=True).items():
        setattr(bank, field, value)
    
    db.add(bank)
    db.commit()
    db.refresh(bank)
    return bank

@router.delete("/{bank_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_bank(
    bank_id: int, 
    db: Session = Depends(get_db)
):
    """
    Delete a bank (soft delete).
    """
    bank = db.query(Bank).filter(Bank.id == bank_id, Bank.is_active == True).first()
    if not bank:
        raise HTTPException(status_code=404, detail="Bank not found")
    
    # Soft delete
    bank.is_active = False
    db.add(bank)
    db.commit()
    return None