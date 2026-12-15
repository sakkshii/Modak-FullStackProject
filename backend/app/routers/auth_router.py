
import os

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from app.core.auth_dependencies import get_current_admin
from app.core.security import (
    create_access_token,
    ACCESS_TOKEN_EXPIRE_MINUTES
)
from app.database.dependencies import get_db
from app.schema.admin_schema import AdminLogin, AdminResponse
from app.services import auth_service


router = APIRouter(
    prefix="/admin",
    tags=["Authentication"]
)

COOKIE_SECURE = (
    os.getenv("COOKIE_SECURE", "true").lower() == "true"
)


@router.post("/login", response_model=AdminResponse)
def login(
    data: AdminLogin,
    response: Response,
    db: Session = Depends(get_db)
):
    admin = auth_service.authenticate_admin(
        db, str(data.email), data.password
    )

    token = create_access_token(admin.admin_id)

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="strict",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/"
    )

    return admin


@router.get("/me", response_model=AdminResponse)
def get_profile(admin=Depends(get_current_admin)):
    return admin


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(
        key="access_token",
        path="/",
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="strict"
    )

    return {"message": "Logged out successfully"}
