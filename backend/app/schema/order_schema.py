from pydantic import BaseModel, Field, field_validator, EmailStr, ConfigDict
from datetime import date, time, datetime
from decimal import Decimal
from typing import Literal

class OrderProduct(BaseModel):
    product_id: int = Field(gt=0)
    quantity: int =Field(gt=0)

class OrderCreate(BaseModel):
    name:str = Field(min_length=1, max_length=100)
    email:EmailStr
    phone:str | None = Field(default=None, max_length=20)
    address:str|None=Field(default=None, max_length=255)
    pickup_date:date
    pickup_time:time
    items: list[OrderProduct] = Field(min_length=1)

    @field_validator("name")
    @classmethod
    def validate_name(cls, value:str)->str:
        value = value.strip()
        if not value:
            raise ValueError("Name cannot be empty")
        return value

class OrderResponse(BaseModel):
    order_id :int
    total_amount: Decimal
    order_status : str
    pickup_date: date
    pickup_time : time 

    model_config = ConfigDict(from_attributes=True)

OrderStatus = Literal[
    "PENDING", "ACCEPTED", 'CANCELLED', "PICKED_UP"
]

class OrderStatusUpdate(BaseModel):
    order_status : OrderStatus

class AdminOrderResppnse(OrderResponse):
    customer_id:int 
    accepted_by : int | None
    created_at: datetime 
    accepted_at:datetime | None =None

    model_config = ConfigDict(from_attributes=True)