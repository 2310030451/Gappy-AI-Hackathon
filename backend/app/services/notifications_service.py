from typing import Dict, List

notifications_db: List[Dict[str, object]] = [
    {'id': 1, 'title': 'Inventory low stock', 'message': 'Lumen Keyboard below threshold', 'severity': 'warning'},
    {'id': 2, 'title': 'Invoice created', 'message': 'Invoice issued for new order', 'severity': 'info'},
]


def list_notifications() -> List[Dict[str, object]]:
    return notifications_db


def create_notification(payload: Dict[str, object]) -> Dict[str, object]:
    notification = {'id': len(notifications_db) + 1, **payload}
    notifications_db.append(notification)
    return notification
