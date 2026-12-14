from datetime import datetime, timezone
from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.repository import order_repository

ALLOWED_TRANSATION = {
    "PENDING" : {"ACCEPTED", "CANCELLED"}, 
    "ACCEPTED": {"PICKED_UP", "CANCELLED"},
    "PICKED_UP": set(),
    "CANCELLED": set(),
}

def list_orders(db:Session, status:str | None =None):
    return order_repository.get_orders(db, status)

def get_order(db:Session, order_id:int):
    order = order_repository.get_order_by_id(db, order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

def update_order_status(db:Session, order_id:int, new_status:str, admin_id:int):
    order = get_order(db, order_id)

    allowed= ALLOWED_TRANSATION.get(order.order_status, set())

    if new_status not in allowed:
        raise HTTPException(status_code=409, detail=f"Cannot change {order.order_status} to {new_status}")

    admin = order_repository.get_admin_by_id(db, admin_id)

    if admin is None:
        raise HTTPException(status_code=404, detail= "admin not found")
    
    try: 
        order.order_status = new_status
        if new_status == "ACCEPTED":
            order.accepted_by = admin.admin_id
            order.accepted_at = datetime.now(timezone.utc).replace(tzinfo=None)
        db.commit()
        db.refresh(order)
        return order 
    except Exception:
        db.rollback()
        raise
