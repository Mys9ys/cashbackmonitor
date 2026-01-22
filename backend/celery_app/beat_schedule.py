from datetime import time

# Configure Celery Beat schedule
def get_beat_schedule():
    return {
        "send-monthly-notifications": {
            "task": "celery_app.tasks.send_monthly_notifications",
            "schedule": 30.0,  # Run every 30 seconds for testing
            # For production, use a daily schedule at a specific time
            # "schedule": crontab(minute=0, hour=9),  # Run daily at 9:00 AM
        },
    }

# For production, you might want to use a more sophisticated schedule
# that runs once per day, for example:
# 
# from celery.schedules import crontab
# 
# def get_beat_schedule():
#     return {
#         "send-monthly-notifications": {
#             "task": "celery_app.tasks.send_monthly_notifications",
#             "schedule": crontab(minute=0, hour=9, day_of_month="28,29,30,31"),  # Run at 9:00 AM on days 28-31
#         },
#     }