# Evangadi Forum - Fullstack Starter

This ZIP contains a ready-to-run starter for **Evangadi Forum** (React frontend + Node/Express backend + MySQL).

## Configuration (required)
1. Import SQL:
   - Run `mysql -u root -p < backend/sql/create_tables.sql`
   - The SQL creates database `evan_for` and tables.

2. Backend:
   - `cd backend`
   - `npm install`
   - Edit `.env` if needed (defaults use DB `evan_for`, user `root`, blank password)
   - Start: `npm run dev`

3. Frontend:
   - `cd frontend`
   - `npm install`
   - Start: `npm start`
   - Open http://localhost:3000

## Notes
- `/api/questions` and other routes are protected: you must login to obtain a JWT.
- Default JWT secret is set in `backend/.env`.
- Adjust MySQL root password in `.env` if your local MySQL uses one.

