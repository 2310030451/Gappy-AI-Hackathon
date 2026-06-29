from typing import Dict, List

inventory_db: List[Dict[str, object]] = [
    {'id': 1, 'name': 'Aurora Headset', 'sku': 'AUR-001', 'stock': 12, 'category': 'hardware', 'supplier': 'Nova Supply'},
    {'id': 2, 'name': 'Lumen Keyboard', 'sku': 'LUM-002', 'stock': 3, 'category': 'accessories', 'supplier': 'BlueDock'},
]


def list_inventory() -> List[Dict[str, object]]:
    return inventory_db


def create_inventory(payload: Dict[str, object]) -> Dict[str, object]:
    item = {'id': len(inventory_db) + 1, **payload}
    inventory_db.append(item)
    return item
