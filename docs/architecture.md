# Architecture Overview

## Frontend
- Vite + React + TypeScript
- Tailwind CSS for design system and premium dark UI
- Framer Motion for animated transitions
- Recharts for analytics visuals
- React Router for multi-page navigation

## Backend
- FastAPI application exposing REST endpoints
- Modular route structure prepared for future expansion
- Dummy data services to mirror real SaaS behavior

## Database
- PostgreSQL-ready schema with core tables for businesses, customers, orders, and inventory

## Deployment
- Frontend deploys to Vercel
- Backend deploys to Render
- Database uses Supabase PostgreSQL
