from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.session import SessionLocal
from app.models.cashback_category import CashbackCategory
from app.schemas.cashback_category import CashbackCategory, CashbackCategoryCreate, CashbackCategoryUpdate

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[CashbackCategory])
def get_cashback_categories(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db)
):
    """
    Retrieve cashback categories.
    """
    categories = db.query(CashbackCategory).filter(CashbackCategory.is_active == True).offset(skip).limit(limit).all()
    return categories

@router.get("/{category_id}", response_model=CashbackCategory)
def get_cashback_category(
    category_id: int, 
    db: Session = Depends(get_db)
):
    """
    Get cashback category by ID.
    """
    category = db.query(CashbackCategory).filter(CashbackCategory.id == category_id, CashbackCategory.is_active == True).first()
    if not category:
        raise HTTPException(status_code=404, detail="Cashback category not found")
    return category

@router.post("/", response_model=CashbackCategory, status_code=status.HTTP_201_CREATED)
def create_cashback_category(
    category_in: CashbackCategoryCreate, 
    db: Session = Depends(get_db)
):
    """
    Create new cashback category.
    """
    # Check if category with same name already exists
    existing_category = db.query(CashbackCategory).filter(CashbackCategory.name == category_in.name, CashbackCategory.is_active == True).first()
    if existing_category:
        raise HTTPException(
            status_code=400,
            detail="Cashback category with this name already exists"
        )
    
    category = CashbackCategory(**category_in.dict())
    db.add(category)
    db.commit()
    db.refresh(category)
    return category

@router.put("/{category_id}", response_model=CashbackCategory)
def update_cashback_category(
    category_id: int, 
    category_in: CashbackCategoryUpdate, 
    db: Session = Depends(get_db)
):
    """
    Update a cashback category.
    """
    category = db.query(CashbackCategory).filter(CashbackCategory.id == category_id, CashbackCategory.is_active == True).first()
    if not category:
        raise HTTPException(status_code=404, detail="Cashback category not found")
    
    # Check if name is being updated and if it already exists
    if category_in.name and category_in.name != category.name:
        existing_category = db.query(CashbackCategory).filter(CashbackCategory.name == category_in.name, CashbackCategory.is_active == True).first()
        if existing_category:
            raise HTTPException(
                status_code=400,
                detail="Cashback category with this name already exists"
            )
    
    for field, value in category_in.dict(exclude_unset=True).items():
        setattr(category, field, value)
    
    db.add(category)
    db.commit()
    db.refresh(category)
    return category

@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_cashback_category(
    category_id: int, 
    db: Session = Depends(get_db)
):
    """
    Delete a cashback category (soft delete).
    """
    category = db.query(CashbackCategory).filter(CashbackCategory.id == category_id, CashbackCategory.is_active == True).first()
    if not category:
        raise HTTPException(status_code=404, detail="Cashback category not found")
    
    # Soft delete
    category.is_active = False
    db.add(category)
    db.commit()
    return None