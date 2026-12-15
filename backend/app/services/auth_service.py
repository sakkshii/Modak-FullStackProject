from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.core.security import verify_password
from app.repository import admin_repository

def authenticate_admin(db:Session, email:str, password:str):
    admin = admin_repository.get_admin_by_email(db, email.strip().lower())

    if admin is None or not verify_password(password, admin.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return admin 
