from typing import Dict, List

campaigns_db: List[Dict[str, object]] = [
    {'id': 1, 'name': 'Summer launch', 'channel': 'email', 'status': 'ready'},
]


def list_campaigns() -> List[Dict[str, object]]:
    return campaigns_db


def create_campaign(payload: Dict[str, object]) -> Dict[str, object]:
    campaign = {'id': len(campaigns_db)+1, **payload}
    campaigns_db.append(campaign)
    return campaign
