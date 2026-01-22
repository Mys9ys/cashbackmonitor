from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # API Settings
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Cashback Monitor"

    # Database Settings
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_USER: str = "cashback_user"
    POSTGRES_PASSWORD: str = "cashback_password"
    POSTGRES_DB: str = "cashback_monitor"
    SQLALCHEMY_DATABASE_URI: Optional[str] = None

    # Initialize database URI
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        if self.SQLALCHEMY_DATABASE_URI is None:
            self.SQLALCHEMY_DATABASE_URI = f"postgresql://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_SERVER}/{self.POSTGRES_DB}"

    # Celery Settings
    CELERY_BROKER_URL: str = "redis://localhost:39/0"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/0"

    # Notification Settings
    NOTIFICATION_DAYS_BEFORE: int = 3  # Days before month end to send notifications

    # Security Settings
    SECRET_KEY: str = "09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    class Config:
        case_sensitive = True
        env_file = ".env"


settings = Settings()