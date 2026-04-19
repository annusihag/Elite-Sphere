<<<<<<< HEAD
# Elite Sphere Store

A full-stack ecommerce website for a clothing brand built with:

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: local file-based JSON storage

## Project Structure

```text
arti project/
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── db.js
│       └── server.js
├── frontend/
│   ├── auth.html
│   ├── cart.html
│   ├── index.html
│   ├── orders.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       ├── auth.js
│       ├── cart.js
│       ├── common.js
│       ├── home.js
│       └── orders.js
├── .gitignore
├── package.json
└── README.md
```

## Features

- Clothing storefront with a custom modern UI
- Product listing with search and category filters
- User registration and login
- Persistent cart stored in the database
- Checkout form and order placement
- Order history page
- Seeded clothing products and categories
- Backend serves the frontend automatically

## Run The Project

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Copy environment variables:

```bash
copy .env.example .env
```

3. Start the server:

```bash
cd ..
npm run dev
```

4. Open:

```text
http://localhost:4000
```

## Notes

- The local data store is created automatically in `backend/data/store.json`.
- Demo products are seeded automatically on first run.
- The frontend uses `localStorage` to keep the login token in the browser.
