# Assignment Backend

Node.js + Express backend for authentication and tasks CRUD.

Run locally:

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install dependencies: `npm install`.
3. Start: `npm run dev` (requires nodemon) or `npm start`.

APIs:
- POST /api/auth/register
- POST /api/auth/login
- GET/PUT /api/profile (protected)
- GET/POST /api/tasks (protected)
- PUT/DELETE /api/tasks/:id (protected)

See `postman_collection.json` for example requests.
