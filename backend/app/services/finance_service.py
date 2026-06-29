from typing import Dict, List

finance_db: List[Dict[str, object]] = [
    {'id': 1, 'type': 'invoice', 'amount': 1240, 'description': 'Order invoice'},
    {'id': 2, 'type': 'expense', 'amount': 350, 'description': 'Ad spend'},
]


def list_finance() -> List[Dict[str, object]]:
    return finance_db


def create_finance(payload: Dict[str, object]) -> Dict[str, object]:
    item = {'id': len(finance_db) + 1, **payload}
    finance_db.append(item)
    return item
