from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime, date
import calendar

from app.db.session import SessionLocal
from app.models.user_selection import UserSelection
from app.models.card import Card
from app.models.bank import Bank
from app.models.cashback_category import CashbackCategory
from app.schemas.user_selection import UserSelection, UserSelectionCreate, UserSelectionUpdate
from app.core.config import settings

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[UserSelection])
def get_user_selections(
    user_id: str = None,
    card_id: int = None,
    category_id: int = None,
    month: int = None,
    year: int = None,
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db)
):
    """
    Retrieve user selections with optional filtering.
    """
    query = db.query(UserSelection)
    
    if user_id:
        query = query.filter(UserSelection.user_id == user_id)
    if card_id:
        query = query.filter(UserSelection.card_id == card_id)
    if category_id:
        query = query.filter(UserSelection.category_id == category_id)
    if month:
        query = query.filter(UserSelection.month == month)
    if year:
        query = query.filter(UserSelection.year == year)
    
    selections = query.offset(skip).limit(limit).all()
    
    # Add related names to response
    for selection in selections:
        if selection.card and selection.card.bank:
            selection.bank_name = selection.card.bank.name
        if selection.card:
            selection.card_name = selection.card.name
        if selection.category:
            selection.category_name = selection.category.name
    
    return selections

@router.get("/{selection_id}", response_model=UserSelection)
def get_user_selection(
    selection_id: int, 
    db: Session = Depends(get_db)
):
    """
    Get user selection by ID.
    """
    selection = db.query(UserSelection).filter(UserSelection.id == selection_id).first()
    if not selection:
        raise HTTPException(status_code=404, detail="User selection not found")
    
    # Add related names to response
    if selection.card and selection.card.bank:
        selection.bank_name = selection.card.bank.name
    if selection.card:
        selection.card_name = selection.card.name
    if selection.category:
        selection.category_name = selection.category.name
    
    return selection

@router.post("/", response_model=UserSelection, status_code=status.HTTP_201_CREATED)
def create_user_selection(
    selection_in: UserSelectionCreate, 
    db: Session = Depends(get_db)
):
    """
    Create new user selection.
    """
    # Validate month and year
    if selection_in.month < 1 or selection_in.month > 12:
        raise HTTPException(
            status_code=400,
            detail="Month must be between 1 and 12"
        )
    
    current_year = datetime.now().year
    # Allow current year and next year
    if selection_in.year < current_year or selection_in.year > current_year + 1:
        raise HTTPException(
            status_code=400,
            detail=f"Year must be {current_year} or {current_year + 1}"
        )
    
    # Verify card exists
    card = db.query(Card).filter(Card.id == selection_in.card_id, Card.is_active == True).first()
    if not card:
        raise HTTPException(
            status_code=400,
            detail="Card not found"
        )
    
    # Verify category exists
    category = db.query(CashbackCategory).filter(CashbackCategory.id == selection_in.category_id, CashbackCategory.is_active == True).first()
    if not category:
        raise HTTPException(
            status_code=400,
            detail="Cashback category not found"
        )
    
    # Check if this selection already exists (prevent duplicates)
    existing_selection = db.query(UserSelection).filter(
        UserSelection.user_id == selection_in.user_id,
        UserSelection.card_id == selection_in.card_id,
        UserSelection.category_id == selection_in.category_id,
        UserSelection.month == selection_in.month,
        UserSelection.year == selection_in.year
    ).first()
    
    if existing_selection:
        raise HTTPException(
            status_code=400,
            detail="This selection already exists"
        )
    
    # Check if the same category is already selected for another card from the same bank
    # First, find the bank of the current card
    bank_id = card.bank_id
    
    # Find other cards from the same bank
    other_cards = db.query(Card).filter(
        Card.bank_id == bank_id,
        Card.id != selection_in.card_id,
        Card.is_active == True
    ).all()
    
    # Check if the same category is selected for any of these cards in the same month/year
    for other_card in other_cards:
        conflicting_selection = db.query(UserSelection).filter(
            UserSelection.user_id == selection_in.user_id,
            UserSelection.card_id == other_card.id,
            UserSelection.category_id == selection_in.category_id,
            UserSelection.month == selection_in.month,
            UserSelection.year == selection_in.year
        ).first()
        
        if conflicting_selection:
            raise HTTPException(
                status_code=400,
                detail=f"Category '{category.name}' is already selected for another {card.bank.name} card in {selection_in.month}/{selection_in.year}"
            )
    
    selection = UserSelection(**selection_in.dict())
    db.add(selection)
    db.commit()
    db.refresh(selection)
    
    # Add related names to response
    selection.card_name = card.name
    selection.bank_name = card.bank.name
    selection.category_name = category.name
    
    return selection

@router.put("/{selection_id}", response_model=UserSelection)
def update_user_selection(
    selection_id: int, 
    selection_in: UserSelectionUpdate, 
    db: Session = Depends(get_db)
):
    """
    Update a user selection.
    """
    selection = db.query(UserSelection).filter(UserSelection.id == selection_id).first()
    if not selection:
        raise HTTPException(status_code=404, detail="User selection not found")
    
    # Get current card and category for reference
    card = db.query(Card).filter(Card.id == selection.card_id, Card.is_active == True).first()
    category = db.query(CashbackCategory).filter(CashbackCategory.id == selection.category_id, CashbackCategory.is_active == True).first()
    
    # Apply updates
    for field, value in selection_in.dict(exclude_unset=True).items():
        setattr(selection, field, value)
    
    # Validate month and year if they were updated
    if hasattr(selection_in, 'month') and selection.month:
        if selection.month < 1 or selection.month > 12:
            raise HTTPException(
                status_code=400,
                detail="Month must be between 1 and 12"
            )
    
    if hasattr(selection_in, 'year') and selection.year:
        current_year = datetime.now().year
        if selection.year < current_year or selection.year > current_year + 1:
            raise HTTPException(
                status_code=400,
                detail=f"Year must be {current_year} or {current_year + 1}"
            )
    
    db.add(selection)
    db.commit()
    db.refresh(selection)
    
    # Add related names to response
    if card:
        selection.card_name = card.name
        selection.bank_name = card.bank.name
    if category:
        selection.category_name = category.name
    
    return selection

@router.delete("/{selection_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_selection(
    selection_id: int, 
    db: Session = Depends(get_db)
):
    """
    Delete a user selection.
    """
    selection = db.query(UserSelection).filter(UserSelection.id == selection_id).first()
    if not selection:
        raise HTTPException(status_code=404, detail="User selection not found")
    
    db.delete(selection)
    db.commit()
    return None

@router.get("/user/{user_id}/summary/{year}/{month}")
def get_user_selection_summary(
    user_id: str,
    year: int,
    month: int,
    db: Session = Depends(get_db)
):
    """
    Get summary of user selections for a specific month and year.
    """
    # Validate month and year
    if month < 1 or month > 12:
        raise HTTPException(
            status_code=400,
            detail="Month must be between 1 and 12"
        )
    
    current_year = datetime.now().year
    if year < current_year - 1 or year > current_year + 1:
        raise HTTPException(
            status_code=400,
            detail="Year must be within one year of current year"
        )
    
    # Get all selections for user, month, year
    selections = db.query(UserSelection).filter(
        UserSelection.user_id == user_id,
        UserSelection.month == month,
        UserSelection.year == year
    ).all()
    
    if not selections:
        return {
            "user_id": user_id,
            "year": year,
            "month": month,
            "total_selections": 0,
            "selections": [],
            "summary": "No selections found for this period"
        }
    
    result_selections = []
    for selection in selections:
        card = db.query(Card).filter(Card.id == selection.card_id, Card.is_active == True).first()
        bank = db.query(Bank).filter(Bank.id == card.bank_id, Bank.is_active == True).first() if card else None
        category = db.query(CashbackCategory).filter(CashbackCategory.id == selection.category_id, CashbackCategory.is_active == True).first()
        
        result_selections.append({
            "selection_id": selection.id,
            "card_name": card.name if card else "Unknown",
            "bank_name": bank.name if bank else "Unknown",
            "bank_logo_url": bank.logo_url if bank else None,
            "category_name": category.name if category else "Unknown",
            "category_icon_url": category.icon_url if category else None
        })
    
    return {
        "user_id": user_id,
        "year": year,
        "month": month,
        "total_selections": len(result_selections),
        "selections": result_selections,
        "summary": f"Found {len(result_selections)} selections for {month}/{year}"
    }

@router.get("/available-categories/{user_id}/{card_id}/{year}/{month}")
def get_available_categories(
    user_id: str,
    card_id: int,
    year: int,
    month: int,
    db: Session = Depends(get_db)
):
    """
    Get available cashback categories for a specific card, excluding those already 
    selected for other cards from the same bank.
    """
    # Validate inputs
    if month < 1 or month > 12:
        raise HTTPException(
            status_code=400,
            detail="Month must be between 1 and 12"
        )
    
    current_year = datetime.now().year
    if year < current_year or year > current_year + 1:
        raise HTTPException(
            status_code=400,
            detail=f"Year must be {current_year} or {current_year + 1}"
        )
    
    # Get the card and its bank
    card = db.query(Card).filter(Card.id == card_id, Card.is_active == True).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    bank = db.query(Bank).filter(Bank.id == card.bank_id, Bank.is_active == True).first()
    if not bank:
        raise HTTPException(status_code=404, detail="Bank not found")
    
    # Get all active categories
    all_categories = db.query(CashbackCategory).filter(CashbackCategory.is_active == True).all()
    
    # Get other cards from the same bank
    other_cards = db.query(Card).filter(
        Card.bank_id == bank.id,
        Card.id != card.id,
        Card.is_active == True
    ).all()
    
    # Get categories already selected for other cards from this bank in the same month/year
    used_category_ids = set()
    used_categories_info = []
    
    for other_card in other_cards:
        selections = db.query(UserSelection).filter(
            UserSelection.user_id == user_id,
            UserSelection.card_id == other_card.id,
            UserSelection.month == month,
            UserSelection.year == year
        ).all()
        
        for selection in selections:
            category = db.query(CashbackCategory).filter(CashbackCategory.id == selection.category_id, CashbackCategory.is_active == True).first()
            if category:
                used_category_ids.add(category.id)
                used_categories_info.append({
                    "category_id": category.id,
                    "category_name": category.name,
                    "card_name": other_card.name,
                    "bank_name": bank.name,
                    "bank_logo_url": bank.logo_url
                })
    
    # Filter out used categories
    available_categories = [
        {
            "id": category.id,
            "name": category.name,
            "description": category.description,
            "icon_url": category.icon_url,
            "is_available": category.id not in used_category_ids
        }
        for category in all_categories
    ]
    
    return {
        "card_id": card.id,
        "card_name": card.name,
        "bank_id": bank.id,
        "bank_name": bank.name,
        "bank_logo_url": bank.logo_url,
        "year": year,
        "month": month,
        "total_categories": len(available_categories),
        "available_count": len([c for c in available_categories if c["is_available"]]),
        "used_count": len(used_category_ids),
        "categories": available_categories,
        "used_categories_info": used_categories_info,
        "summary": f"{len(available_categories)} total categories, {len([c for c in available_categories if c['is_available']])} available for selection"
    }