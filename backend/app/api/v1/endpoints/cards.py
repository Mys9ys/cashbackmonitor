from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.session import SessionLocal
from app.models.card import Card
from app.models.bank import Bank
from app.schemas.card import Card, CardCreate, CardUpdate

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[Card])
def get_cards(
    skip: int = 0, 
    limit: int = 100, 
    bank_id: int = None,
    db: Session = Depends(get_db)
):
    """
    Retrieve cards with optional filtering by bank.
    """
    query = db.query(Card).filter(Card.is_active == True)
    
    if bank_id:
        query = query.join(Bank).filter(Bank.id == bank_id, Bank.is_active == True)
    
    cards = query.offset(skip).limit(limit).all()
    
    # Add bank names to response
    for card in cards:
        if card.bank:
            card.bank_name = card.bank.name
    
    return cards

@router.get("/{card_id}", response_model=Card)
def get_card(
    card_id: int, 
    db: Session = Depends(get_db)
):
    """
    Get card by ID.
    """
    card = db.query(Card).filter(Card.id == card_id, Card.is_active == True).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    if card.bank:
        card.bank_name = card.bank.name
    
    return card

@router.post("/", response_model=Card, status_code=status.HTTP_201_CREATED)
def create_card(
    card_in: CardCreate, 
    db: Session = Depends(get_db)
):
    """
    Create new card.
    """
    # Verify bank exists
    bank = db.query(Bank).filter(Bank.id == card_in.bank_id, Bank.is_active == True).first()
    if not bank:
        raise HTTPException(
            status_code=400,
            detail="Bank not found"
        )
    
    card = Card(**card_in.dict())
    db.add(card)
    db.commit()
    db.refresh(card)
    
    # Add bank name to response
    card.bank_name = bank.name
    return card

@router.put("/{card_id}", response_model=Card)
def update_card(
    card_id: int, 
    card_in: CardUpdate, 
    db: Session = Depends(get_db)
):
    """
    Update a card.
    """
    card = db.query(Card).filter(Card.id == card_id, Card.is_active == True).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    # If bank_id is being updated, verify the bank exists
    if card_in.bank_id and card_in.bank_id != card.bank_id:
        bank = db.query(Bank).filter(Bank.id == card_in.bank_id, Bank.is_active == True).first()
        if not bank:
            raise HTTPException(
                status_code=400,
                detail="Bank not found"
            )
    
    for field, value in card_in.dict(exclude_unset=True).items():
        setattr(card, field, value)
    
    db.add(card)
    db.commit()
    db.refresh(card)
    
    # Add bank name to response
    if card.bank:
        card.bank_name = card.bank.name
    
    return card

@router.delete("/{card_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_card(
    card_id: int, 
    db: Session = Depends(get_db)
):
    """
    Delete a card (soft delete).
    """
    card = db.query(Card).filter(Card.id == card_id, Card.is_active == True).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    # Soft delete
    card.is_active = False
    db.add(card)
    db.commit()
    return None