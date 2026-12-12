# Export Import Management System

This is a minimal full-stack sample app with:
- Backend: Node.js + Express
- Database: MySQL (via Sequelize)
- Frontend: static HTML/CSS/JS

Features:
- Admin login (seeded user `admin` / `admin123`)
- Dashboard and generic table views for `customers`, `products`, `orders`, `orderDetails`, `payments`, `shipments`
- CRUD for all entities via API
- Export CSV and PDF for any entity

Setup

1. Copy `.env.example` to `.env` and update DB credentials.

2. Install dependencies:

```powershell
cd "C:\Users\Rasad Dawood Yusuf\OneDrive\Desktop\db mini"
npm install
```

3. Start MySQL and ensure the database in `.env` exists, or create it.

4. Run the server:

```powershell
npm run dev
```

5. Open `http://localhost:3000` and login with `admin` / `admin123`.

Notes
- This is a starter project. For production use: secure the JWT secret, add input validation, error handling, CSRF protection, and serve over HTTPS.
