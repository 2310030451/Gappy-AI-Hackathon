from typing import Dict, List

class AIService:
    def __init__(self, name: str):
        self.name = name

    def run(self) -> Dict[str, object]:
        return {
            'agent': self.name,
            'status': 'active',
            'recommendation': f'{self.name} completed an analysis cycle',
        }


sales_ai = AIService('Sales AI')
inventory_ai = AIService('Inventory AI')
finance_ai = AIService('Finance AI')
marketing_ai = AIService('Marketing AI')
ceo_ai = AIService('CEO AI')


def list_agents() -> List[Dict[str, object]]:
    return [
        sales_ai.run(),
        inventory_ai.run(),
        finance_ai.run(),
        marketing_ai.run(),
        ceo_ai.run(),
    ]
