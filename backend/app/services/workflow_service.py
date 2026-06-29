from typing import Dict, List

workflow_events: List[Dict[str, object]] = []


def process_order(payload: Dict[str, object]) -> Dict[str, object]:
    event = {
        'order_id': payload.get('order_id', 'ORD-1001'),
        'status': 'approved',
        'steps': [
            'Inventory checked stock',
            'Finance generated invoice',
            'CEO requested approval',
            'Owner approved',
            'Inventory updated',
            'Dashboard refreshed',
        ],
    }
    workflow_events.append(event)
    return event
