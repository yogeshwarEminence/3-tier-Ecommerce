# Urbanstore — Development Environment

A production-ready e-commerce application built with a React frontend, a FastAPI backend,
and a PostgreSQL database, following a clean 3-tier architecture.

This is the **development** build: orange theme, development branding, active-development configuration.

## Architecture

```
┌─────────────────────┐      ┌──────────────────────┐      ┌────────────────────┐
│   Presentation       │      │   Business Layer      │      │   Data Layer        │
│   React 18 (Nginx)   │◄────►│   FastAPI + SQLAlchemy│◄────►│   PostgreSQL 16      │
│   Port 80             │      │   Port 8000            │      │   Port 5432          │
└─────────────────────┘      └──────────────────────┘      └────────────────────┘
```

## Tech stack

- **Frontend:** React 18, React Router DOM, Axios, Context API
- **Backend:** Python, FastAPI, SQLAlchemy 2.0, Alembic, JWT (access + refresh tokens), bcrypt
- **Database:** PostgreSQL 16
- **Containerization:** Docker, Docker Compose

## Features

Login, Register, Logout, JWT auth with automatic refresh & auto-logout on session expiry,
protected routes, product listing with search/filter/sort/pagination, product details,
categories, shopping cart, wishlist, checkout, user profile with password change,
order history, and a fully responsive UI.

Refreshing any client-side route (`/products`, `/cart`, `/orders`, `/profile`, etc.) is
handled by an Nginx SPA fallback (`try_files ... /index.html`) so it never 404s.

## Getting started

1. Copy the environment template and adjust secrets:
   ```bash
   cp .env.example .env
   ```
   `.env` already ships with environment-appropriate values for this branch, but you
   should replace `SECRET_KEY`, `REFRESH_SECRET_KEY`, and `POSTGRES_PASSWORD` before
   any real deployment.

2. Start everything with one command:
   ```bash
   docker compose up --build
   ```

3. Open the app:
   - Frontend: http://localhost
   - Backend API docs: http://localhost:8000/docs
   - Health check: http://localhost:8000/health

On first boot, the backend automatically waits for Postgres, runs Alembic migrations,
and seeds the database with categories and products.

## Project structure

```
.
├── backend/
│   ├── app/
│   │   ├── api/routes/       # auth, users, products, categories, cart, wishlist, orders
│   │   ├── core/              # config, security (JWT, password hashing)
│   │   ├── db/                 # SQLAlchemy engine/session
│   │   ├── models/            # ORM models
│   │   ├── schemas/           # Pydantic request/response schemas
│   │   ├── main.py            # FastAPI app + routers
│   │   └── seed.py             # database seed script
│   ├── alembic/                # migrations
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/axios.js        # axios instance + auto token refresh
│   │   ├── context/            # Auth, Cart, Wishlist contexts
│   │   ├── components/         # Navbar, ProductCard, Pagination, ProtectedRoute...
│   │   ├── pages/               # Login, Register, Products, Cart, Checkout, Orders...
│   │   └── App.jsx
│   ├── nginx.conf               # SPA fallback routing
│   └── Dockerfile
├── docker-compose.yml
└── .env.example
```

## Authentication flow

- On login/register, the API issues a short-lived **access token** (JWT, 30 min) and a
  **refresh token** (JWT, 7 days) whose `jti` is stored server-side so it can be revoked.
- The frontend axios client attaches the access token to every request and, on a `401`,
  automatically calls `/auth/refresh` once, retries the original request, and only signs
  the user out if the refresh itself fails — giving a seamless "stay logged in" experience
  without exposing long-lived tokens to unnecessary risk.
- Logging out revokes the refresh token server-side.

## Environment configuration

All URLs and secrets are supplied via environment variables — see `.env.example` at the
project root, plus `backend/.env.example` and `frontend/.env.example` for standalone runs.
Nothing is hardcoded in source.
