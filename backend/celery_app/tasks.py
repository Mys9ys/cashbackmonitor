from celery import shared_task
from datetime import datetime, date
import calendar
from typing import List

from app.db.session import SessionLocal
from app.models.user_selection import UserSelection
from app.models.card import Card
from app.models.bank import Bank
from app.models.cashback_category import CashbackCategory
from app.core.config import settings

@shared_task
def send_monthly_notifications():
    """
    Send notifications to users 2-3 days before month end to remind them 
    to set up cashback categories for the next month.
    """
    db = SessionLocal()
    try:
        # Get current date
        today = date.today()
        
        # Calculate days in current month
        _, days_in_month = calendar.monthrange(today.year, today.month)
        
        # Check if today is 2-3 days before month end
        days_until_month_end = days_in_month - today.day
        
        if days_until_month_end > settings.NOTIFICATION_DAYS_BEFORE or days_until_month_end <= 0:
            print(f"Skipping notifications: {days_until_month_end} days until month end")
            return
        
        # Determine next month and year
        if today.month == 12:
            next_month = 1
            next_year = today.year + 1
        else:
            next_month = today.month + 1
            next_year = today.year
        
        # Get all unique user_ids who have made selections in the current year
        user_ids = db.query(UserSelection.user_id).filter(
            UserSelection.year == today.year
        ).distinct().all()
        
        notified_users = []
        
        for (user_id,) in user_ids:
            # Check if user has already set up selections for next month
            existing_selections = db.query(UserSelection).filter(
                UserSelection.user_id == user_id,
                UserSelection.month == next_month,
                UserSelection.year == next_year
            ).first()
            
            if not existing_selections:
                # User hasn't set up selections for next month - send notification
                user_selections = db.query(UserSelection).filter(
                    UserSelection.user_id == user_id,
                    UserSelection.year == today.year,
                    UserSelection.month == today.month
                ).all()
                
                # Get detailed information about user's current selections
                selections_info = []
                for selection in user_selections:
                    card = db.query(Card).filter(Card.id == selection.card_id).first()
                    bank = db.query(Bank).filter(Bank.id == card.bank_id).first() if card else None
                    category = db.query(CashbackCategory).filter(CashbackCategory.id == selection.category_id).first()
                    
                    if card and bank and category:
                        selections_info.append({
                            "card_name": card.name,
                            "bank_name": bank.name,
                            "category_name": category.name
                        })
                
                # Here you would integrate with your notification system
                # This is a placeholder for sending email/SMS/push notification
                notification_result = send_notification(
                    user_id=user_id,
                    next_month=next_month,
                    next_year=next_year,
                    current_selections=selections_info
                )
                
                if notification_result:
                    notified_users.append(user_id)
                
        print(f"Sent notifications to {len(notified_users)} users: {notified_users}")
        
    except Exception as e:
        print(f"Error sending notifications: {str(e)}")
        raise
    finally:
        db.close()


def send_notification(user_id: str, next_month: int, next_year: int, current_selections: List[dict]) -> bool:
    """
    Placeholder function to send notification to user.
    In production, this would integrate with email, SMS, or push notification service.
    """
    # This is where you would implement actual notification logic
    # For example, using Nodemailer, Twilio, Firebase Cloud Messaging, etc.
    
    print(f"[NOTIFICATION] Sending reminder to user {user_id}")
    print(f"Next month: {next_month}/{next_year}")
    print(f"Current selections count: {len(current_selections)}")
    
    # Simulate successful sending
    return True