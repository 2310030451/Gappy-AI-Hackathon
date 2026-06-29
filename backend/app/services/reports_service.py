from typing import Dict, List

reports_db: List[Dict[str, object]] = []


def create_report(payload: Dict[str, object]) -> Dict[str, object]:
    report = {'id': len(reports_db)+1, **payload}
    reports_db.append(report)
    return report


def list_reports() -> List[Dict[str, object]]:
    return reports_db
