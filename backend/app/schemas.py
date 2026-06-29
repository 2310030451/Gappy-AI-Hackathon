from typing import Any, Dict, List, Optional
from pydantic import BaseModel

class HealthResponse(BaseModel):
    status: str
    service: str

class DashboardResponse(BaseModel):
    revenue: float
    expenses: float
    profit: float
    orders: int
    customers: int
    inventory: int
    growth: float
    tasks: int
    pendingApprovals: int
    lowStock: int
