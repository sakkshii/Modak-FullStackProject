from fastapi import FastAPI
from app.routers import product_router
from app.routers import order_router
from app.routers import admin_order_router
from app.routers import auth_router

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to Modak API"}

app.include_router(product_router.router)
app.include_router(order_router.router)
app.include_router(admin_order_router.router)
app.include_router(auth_router.router)