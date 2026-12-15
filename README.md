# Inventory — Orders & Products Management System

A full-stack web application for managing orders and products. The application provides order and product management, filtering, authentication, real-time active session tracking, and a responsive user interface.

**Live Demo:** https://inventory-theta-three.vercel.app/

**Repository:** https://github.com/maskaa22/inventory

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Secure authentication cookies.
- Refresh token handling.
- Logout functionality.

### Orders
- View all orders.
- Display order details in an expandable side panel.
- View the number of products in each order.
- Display order dates in different formats.
- Calculate order totals in multiple currencies.
- Delete orders with a confirmation dialog.

### Products
- View all products.
- Filter products by type.
- Display product information, including name, type, serial number, and status.
- Display warranty dates in different formats.
- Display prices in multiple currencies.
- Show the associated order for each product.

### Interface and additional functionality
- Navigation between Orders and Products pages.
- Real-time date and time display.
- Real-time active session counter using Socket.IO.
- Route transition animations.
- Form validation.
- Internationalization (English and Ukrainian).
- Responsive layout.

## Tech Stack

### Frontend
- React 19
- TypeScript
- Redux Toolkit
- React Redux
- React Router
- Axios
- Bootstrap 5
- i18next
- react-i18next
- Socket.IO Client
- Vite
- Vitest
- React Testing Library

### Backend
- Node.js
- Express 5
- TypeScript
- MySQL 8.4
- MySQL2
- JWT
- bcrypt
- Socket.IO
- REST API

### Tools and Infrastructure
- Docker
- Docker Compose
- Nginx
- Git

## Project Structure

```text
inventory/
├── backend/
│   ├── database/
│   │   └── init.sql
│   ├── src/
│   ├── server.ts
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
├── nginx/
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (22 or later recommended)
- npm
- MySQL 8 (for running without Docker)
- Docker Desktop and Docker Compose (for Docker setup)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/maskaa22/inventory.git
cd inventory
```

### 2. Configure environment variables

Create a `.env` file inside the `backend` directory.

Configure the following variables:

```env
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=inventory
DB_ENABLE_SSL=false

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

FRONTEND_URL=http://localhost:5173
```

Use your own database credentials and generate secure JWT secrets.

### 3. Set up the database

Create a MySQL database named `inventory`.

**Database schema (MySQL Workbench):**

Open `database/SchemaDB.mwb` in MySQL Workbench to view the database design and relationships between tables.

**SQL initialization script:**

Import the schema from:

```text
backend/database/init.sql
```

The SQL file creates the database tables and their relationships.

### 4. Install dependencies

Open a terminal and install backend dependencies:

```bash
cd backend
npm install
```

Open another terminal and install frontend dependencies:

```bash
cd frontend
npm install
```

### 5. Run the application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

The application will be available at:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

## Running with Docker

The project also supports running the application using Docker Compose.

Before starting Docker, create two environment files.

**1. Root `.env` file**

Create `.env` in the project root directory (next to `docker-compose.yml`):

```env
DB_NAME=inventory
DB_USER=inventory_user
DB_PASSWORD=your_database_password
DB_ROOT_PASSWORD=your_root_password
DB_HOST=db
DB_PORT=3306

From the project root directory, run:

```bash
docker compose up --build
```

Open the application:

```text
http://localhost
```

To stop the containers:

```bash
docker compose down
```

To stop containers and remove the database volume:

```bash
docker compose down -v
```

**Warning:** The `-v` option deletes the persisted local database data.

## Testing

The frontend uses Vitest and React Testing Library.

Run tests in watch mode:

```bash
cd frontend
npm test
```

Run tests once:

```bash
npm run test:run
```

## Database Schema

The database schema is located at:

```text
backend/database/init.sql
```

It can be opened and inspected using MySQL Workbench.

The database includes the following tables:

| Table | Description |
|---|---|
| `users` | User accounts and authentication data |
| `refresh_tokens` | Refresh token records |
| `orders` | Orders information |
| `products` | Products associated with orders |
| `product_prices` | Product prices in different currencies |

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** TiDB Cloud

Live application: https://inventory-theta-three.vercel.app/

---

Developed as a full-stack web development test assignment.