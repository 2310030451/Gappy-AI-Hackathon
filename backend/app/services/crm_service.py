from typing import Dict, List

customers_db: List[Dict[str, object]] = [
    {'id': 1, 'name': 'Aarav Patel', 'email': 'aarav@northstar.com', 'company': 'Northstar Labs', 'phone': '+91 90000 00000', 'tag': 'vip', 'spend': 12400},
    {'id': 2, 'name': 'Meera Shah', 'email': 'meera@elevate.io', 'company': 'Elevate Co', 'phone': '+91 90000 11111', 'tag': 'returning', 'spend': 6800},
]


def list_customers() -> List[Dict[str, object]]:
    return customers_db


def create_customer(payload: Dict[str, object]) -> Dict[str, object]:
    customer = {'id': len(customers_db) + 1, **payload}
    customers_db.append(customer)
    return customer
