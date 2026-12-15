
from getpass import getpass

from sqlalchemy import select

from app.database.connection import SessionLocal
from app.models.admin import Admin
from app.core.security import hash_password


def create_admin():
    name = input("Admin name: ").strip()
    email = input("Admin email: ").strip().lower()
    password = getpass("Password: ")
    role = input("Role (OWNER/ADMIN): ").strip().upper()

    if not name or not email:
        print("Name and email are required.")
        return

    if role not in {"OWNER", "ADMIN"}:
        print("Invalid role.")
        return

    if len(password) < 12:
        print("Password must have at least 12 characters.")
        return

    with SessionLocal() as db:
        existing = db.scalar(
            select(Admin).where(Admin.email == email)
        )

        if existing:
            print("Admin already exists.")
            return

        admin = Admin(
            name=name,
            email=email,
            password_hash=hash_password(password),
            role=role
        )

        db.add(admin)
        db.commit()

        print("Admin created successfully!")


if __name__ == "__main__":
    create_admin()
