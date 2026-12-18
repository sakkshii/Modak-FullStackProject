from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.admin import Admin 

def get_admin_by_email(db:Session, email:str):
    return db.scalar(
        select(Admin).where(Admin.email == email)
    )

def get_admin_by_id(db:Session, admin_id:int):
    return db.get(Admin, admin_id)
