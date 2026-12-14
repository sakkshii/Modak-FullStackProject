import os

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.database.dev_admin import require_dev_admin
from app.schema.order_schema import AdminOrderResppnse, OrderStatusUpdate, OrderStatus

from app.services import admin_order_service

router = APIRouter(
    prefix="/admin/orders", tags=['Admin Orders'], dependencies=[Depends(require_dev_admin)]

)

@router.get("", response_model=list[AdminOrderResppnse])
def list_orders(status:OrderStatus |None=None, db:Session=Depends(get_db)):
    return admin_order_service.list_orders(db, status)

@router.get("/{order_id}", response_model=AdminOrderResppnse)
def get_order(order_id:int, db:Session=Depends(get_db)):
    return admin_order_service.get_order(db, order_id)

@router.patch("/{order_id}/status", response_model=AdminOrderResppnse)
def update_status(order_id:int, data:OrderStatusUpdate, db:Session=Depends(get_db)):
    admin_id = int(os.getenv("DEV_ADMIN_ID", "0"))

    if admin_id <= 0:
        raise HTTPException(503, "Development admin not configured")
    return admin_order_service.update_order_status(db, order_id, data.order_status, admin_id)
