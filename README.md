# BusinessOS AI

BusinessOS AI is a premium AI-native operating system for small businesses. It combines customer management, inventory intelligence, finance automation, marketing orchestration, and AI employee supervision in a polished dark-mode SaaS experience.

## Stack
- Frontend: React, Vite, TypeScript, Tailwind CSS, Framer Motion
- Backend: FastAPI, Python
- Database: PostgreSQL (Supabase-ready schema)
- Deployment: Vercel + Render

## Folders
- frontend/
- backend/
- database/
- docs/
- assets/

## Run locally
### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Tests
```bash
cd backend
pytest -q
```

## Environment variables
Create a .env file in the frontend and backend as needed:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## Deployment notes
- Vercel: deploy the frontend directory
- Render: deploy the backend with the FastAPI app
- Use Supabase PostgreSQL and apply the SQL in database/schema.sql
