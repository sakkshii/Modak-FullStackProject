
import jwt

from fastapi import Cookie, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.database.dependencies import get_db
from app.repository import admin_repository


def get_current_admin(
    access_token: str | None = Cookie(default=None),
    db: Session = Depends(get_db)
):
    if not access_token:
        raise HTTPException(401, "Login required")

    try:
        admin_id = decode_access_token(access_token)

    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise HTTPException(
            401, "Invalid or expired session"
        )

    admin = admin_repository.get_admin_by_id(
        db, admin_id
    )

    if admin is None:
        raise HTTPException(401, "Admin not found")

    if admin.role not in {"OWNER", "ADMIN"}:
        raise HTTPException(403, "Access denied")

    return admin


def require_owner(admin=Depends(get_current_admin)):
    if admin.role != "OWNER":
        raise HTTPException(403, "Owner access required")

    return admin
