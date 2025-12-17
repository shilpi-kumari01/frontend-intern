<<<<<<< HEAD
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

=======
# frontend-intern
This project is a full-stack web application developed as part of a Frontend Developer Intern assignment. The application demonstrates secure authentication, protected routes, dashboard functionality, and frontend-backend integration with scalability in mind.
>>>>>>> 74edf1f01688815fa91b8fd62ec3805318f415fd
