from pydantic import BaseModel, EmailStr, ConfigDict, Field

class AdminLogin(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=256)

class AdminResponse(BaseModel):
    admin_id:int
    name:str 
    email: EmailStr
    role: str 

    model_config = ConfigDict(from_attributes=True)
    