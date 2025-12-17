# Scalable Web App - Assignment

This workspace contains a full-stack example app (frontend + backend) with JWT auth and a simple tasks CRUD.

Folders:
- `backend/` - Node.js + Express API
- `frontend/` - React + Vite + Tailwind UI

Quick start (dev):

1. Backend
   - cd backend
   - copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`
   - npm install
   - npm run dev

2. Frontend
   - cd frontend
   - npm install
   - npm run dev

Notes on scaling:
- Move env secrets to a secret store, use connection pooling, add rate-limiting and request logging.
- For production, serve frontend from CDN, and backend behind a load balancer with multiple instances and shared DB.
- Use Redis for session caching and background workers for long tasks.

