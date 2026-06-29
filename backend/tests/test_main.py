from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json()['status'] == 'ok'


def test_dashboard_endpoint():
    response = client.get('/api/dashboard')
    assert response.status_code == 200
    assert 'revenue' in response.json()


def test_signup_and_login_flow():
    signup = client.post('/api/auth/signup', json={'email': 'ops@example.com', 'password': 'StrongPass1!', 'name': 'Ops User', 'role': 'owner'})
    assert signup.status_code == 200

    login = client.post('/api/auth/login', json={'email': 'ops@example.com', 'password': 'StrongPass1!'})
    assert login.status_code == 200
    assert 'token' in login.json()


def test_crud_endpoints():
    customers = client.get('/api/customers')
    assert customers.status_code == 200
    assert isinstance(customers.json(), list)

    orders = client.post('/api/orders', json={'customer_name': 'Ava', 'status': 'processing', 'total': 1200})
    assert orders.status_code == 200
    assert 'id' in orders.json()

    inventory = client.get('/api/inventory')
    assert inventory.status_code == 200
