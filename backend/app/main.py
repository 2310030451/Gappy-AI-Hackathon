from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.models import AuthResponse, CustomerCreate, FinanceCreate, InventoryCreate, NotificationCreate, OrderCreate, ReportCreate, UserCreate, UserLogin
from app.services.ai_service import list_agents
from app.services.auth_service import authenticate_user, register_user
from app.services.crm_service import create_customer, list_customers
from app.services.finance_service import create_finance, list_finance
from app.services.inventory_service import create_inventory, list_inventory
from app.services.marketing_service import create_campaign, list_campaigns
from app.services.notifications_service import create_notification, list_notifications
from app.services.orders_service import create_order, list_orders
from app.services.reports_service import create_report, list_reports
from app.services.workflow_service import process_order

app = FastAPI(title='BusinessOS AI API', version='1.0.0')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'businessos-ai'}


@app.get('/api/dashboard')
def dashboard():
    return {
        'revenue': 248400,
        'expenses': 98250,
        'profit': 150150,
        'orders': 184,
        'customers': 1280,
        'inventory': 93,
        'growth': 18.2,
        'tasks': 7,
        'pendingApprovals': 3,
        'lowStock': 5,
    }


@app.post('/api/auth/signup', response_model=AuthResponse)
def signup(payload: UserCreate):
    try:
        user = register_user(payload.model_dump())
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return {'token': 'demo-token', 'user': user}


@app.post('/api/auth/login', response_model=AuthResponse)
def login(payload: UserLogin):
    try:
        auth = authenticate_user(payload.email, payload.password)
    except ValueError as exc:
        raise HTTPException(status_code=401, detail=str(exc)) from exc
    return auth


@app.get('/api/customers')
def customers():
    return list_customers()


@app.post('/api/customers')
def create_customer_endpoint(payload: CustomerCreate):
    return create_customer(payload.model_dump())


@app.get('/api/orders')
def orders():
    return list_orders()


@app.post('/api/orders')
def create_order_endpoint(payload: OrderCreate):
    return create_order(payload.model_dump())


@app.get('/api/inventory')
def inventory():
    return list_inventory()


@app.post('/api/inventory')
def create_inventory_endpoint(payload: InventoryCreate):
    return create_inventory(payload.model_dump())


@app.get('/api/finance')
def finance():
    return list_finance()


@app.post('/api/finance')
def create_finance_endpoint(payload: FinanceCreate):
    return create_finance(payload.model_dump())


@app.get('/api/ai-employees')
def ai_employees():
    return list_agents()


@app.get('/api/notifications')
def notifications():
    return list_notifications()


@app.post('/api/notifications')
def create_notification_endpoint(payload: NotificationCreate):
    return create_notification(payload.model_dump())


@app.get('/api/reports')
def reports():
    return list_reports()


@app.post('/api/reports')
def create_report_endpoint(payload: ReportCreate):
    return create_report(payload.model_dump())


@app.get('/api/marketing')
def marketing():
    return list_campaigns()


@app.post('/api/marketing')
def create_marketing_endpoint(payload: dict):
    return create_campaign(payload)


@app.post('/api/workflow')
def workflow(payload: dict):
    return process_order(payload)
