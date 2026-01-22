from celery import Celery
from app.core.config import settings

# Create Celery app
celery_app = Celery("cashback_monitor")

celery_app.conf.update(
    broker_url=settings.CELERY_BROKER_URL,
    result_backend=settings.CELERY_RESULT_BACKEND,
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)

from . import tasks

from . import tasks
from .beat_schedule import get_beat_schedule

def include_tasks():
    """
    Include all tasks modules.
    """
    celery_app.autodiscover_tasks(["celery_app"])

# Include tasks
include_tasks()

# Configure periodic tasks
celery_app.conf.beat_schedule = get_beat_schedule()