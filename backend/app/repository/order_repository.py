from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.customer import Customer
from app.models.product import Product
from app.models.order import Order
from app.models.order_detail import OrderDetail

def find_customer_by_email(db:Session, email:str):
    return db.scalars(
        select(Customer).where(Customer.email == email)
    ).first()
def find_product(db:Session, product_id:int):
    return db.get(Product, product_id)

def add_customer(db: Session, customer:Customer):
    db.add(customer)
    db.flush()
    return customer

def add_order(db:Session, order:Order):
    db.add(order)
    db.flush()
    return order

def add_order_details(db:Session, detail: OrderDetail):
    db.add(detail)

def get_orders(db:Session, status:str|None =None):
    statement = select(Order).order_by(Order.created_at.desc())

    if status is not None:
        statement = statement.where(Order.order_status == status)
    return db.scalars(statement).all()

def get_order_by_id(db:Session, order_id:int):
    return db.get(Order, order_id)

def get_admin_by_id(db:Session, admin_id:int):
    from app.models.admin import Admin
    return db.get(Admin, admin_id)
