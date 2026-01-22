from fastapi import APIRouter

from app.api.v1.endpoints import banks, cards, cashback_categories, user_selections, uploads, auth

api_router = APIRouter()

api_router.include_router(banks.router, prefix="/banks", tags=["banks"])
api_router.include_router(cards.router, prefix="/cards", tags=["cards"])
api_router.include_router(cashback_categories.router, prefix="/cashback-categories", tags=["cashback-categories"])
api_router.include_router(user_selections.router, prefix="/user-selections", tags=["user-selections"])
api_router.include_router(uploads.router, prefix="/uploads", tags=["uploads"])
api_router.include_router(auth.api_router, prefix="/auth", tags=["auth"])