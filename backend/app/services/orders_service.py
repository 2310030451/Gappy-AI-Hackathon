from typing import Dict, List

orders_db: List[Dict[str, object]] = [
    {'id': 'ORD-1001', 'customer_name': 'Aarav Patel', 'status': 'completed', 'total': 1240, 'notes': 'VIP order'},
]


def list_orders() -> List[Dict[str, object]]:
    return orders_db


def create_order(payload: Dict[str, object]) -> Dict[str, object]:
    order = {'id': f"ORD-{len(orders_db)+1000}", **payload}
    orders_db.append(order)
    return order
