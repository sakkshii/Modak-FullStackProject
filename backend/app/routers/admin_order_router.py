
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.core.auth_dependencies import get_current_admin
from app.models.admin import Admin

from app.schema.order_schema import (
    AdminOrderResponse,
    OrderStatusUpdate,
    OrderStatus
)

from app.services import admin_order_service


router = APIRouter(
    prefix="/admin/orders",
    tags=["Admin Orders"],
    dependencies=[Depends(get_current_admin)]
)


@router.get("", response_model=list[AdminOrderResponse])
def list_orders(
    status: OrderStatus | None = None,
    db: Session = Depends(get_db)
):
    return admin_order_service.list_orders(db, status)


@router.get("/{order_id}", response_model=AdminOrderResponse)
def get_order(
    order_id: int,
    db: Session = Depends(get_db)
):
    return admin_order_service.get_order(db, order_id)


@router.patch(
    "/{order_id}/status",
    response_model=AdminOrderResponse
)
def update_status(
    order_id: int,
    data: OrderStatusUpdate,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin)
):
    return admin_order_service.update_order_status(
        db,
        order_id,
        data.order_status,
        admin.admin_id
    )
