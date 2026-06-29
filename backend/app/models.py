from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class UserCreate(BaseModel):
    email: str
    password: str
    name: str
    role: str = 'employee'


class UserLogin(BaseModel):
    email: str
    password: str


class AuthResponse(BaseModel):
    token: str
    user: Dict[str, Any]


class CustomerCreate(BaseModel):
    name: str
    email: str
    company: Optional[str] = None
    phone: Optional[str] = None
    tag: str = 'new'
    spend: float = 0


class OrderCreate(BaseModel):
    customer_name: str
    status: str = 'pending'
    total: float = 0
    notes: Optional[str] = None


class InventoryCreate(BaseModel):
    name: str
    sku: str
    stock: int = 0
    category: str = 'general'
    supplier: Optional[str] = None


class FinanceCreate(BaseModel):
    type: str
    amount: float
    description: Optional[str] = None


class ReportCreate(BaseModel):
    type: str
    title: str


class NotificationCreate(BaseModel):
    title: str
    message: str
    severity: str = 'info'
