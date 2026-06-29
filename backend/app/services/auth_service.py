import hashlib
import secrets
from datetime import datetime, timedelta
from typing import Dict, List

users_db: List[Dict[str, object]] = []


def _hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


def register_user(payload: Dict[str, object]) -> Dict[str, object]:
    email = str(payload['email'])
    if any(user['email'] == email for user in users_db):
        raise ValueError('User already exists')
    user = {
        'id': len(users_db) + 1,
        'email': email,
        'name': str(payload.get('name', 'User')),
        'role': str(payload.get('role', 'employee')),
        'created_at': datetime.utcnow().isoformat(),
    }
    users_db.append({**user, 'password_hash': _hash_password(str(payload['password']))})
    return user


def authenticate_user(email: str, password: str) -> Dict[str, object]:
    user = next((item for item in users_db if item['email'] == email), None)
    if not user or user['password_hash'] != _hash_password(password):
        raise ValueError('Invalid credentials')
    token = secrets.token_urlsafe(24)
    return {'token': token, 'user': {'id': user['id'], 'email': user['email'], 'name': user['name'], 'role': user['role']}}
