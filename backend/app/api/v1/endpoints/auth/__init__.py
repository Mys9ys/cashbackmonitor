from fastapi import APIRouter

from app.api.v1.endpoints.auth import login, users, password

api_router = APIRouter()

api_router.include_router(login.router, prefix="/login", tags=["login"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(password.router, prefix="/password", tags=["password"])