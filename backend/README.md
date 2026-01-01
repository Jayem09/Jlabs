# Backend API

Node.js/Express backend API for IP Geolocation App.

## Installation

### Prerequisites

- Node.js v14 or higher
- npm (comes with Node.js)

### Setup Steps

1. **Install Dependencies**

   All dependencies are listed in `package.json`. Install them with:

   ```bash
   npm install
   ```

   This will install:

   - `express` - Web framework for Node.js
   - `cors` - Enable CORS for cross-origin requests
   - `bcryptjs` - Password hashing library
   - `jsonwebtoken` - JWT token generation and verification
   - `sqlite3` - SQLite database driver
   - `dotenv` - Environment variable management
   - `nodemon` - Development server with auto-reload (dev dependency)

2. **Configure Environment Variables**

   Create a `.env` file in the backend directory:

   ```bash
   PORT=8000
   JWT_SECRET=your-secret-key-change-in-production
   ```

   Or copy from example:

   ```bash
   cp .env.example .env
   ```

3. **Initialize Database**

   Seed the database with sample users:

   ```bash
   npm run seed
   ```

   This creates:

   - Email: `admin@example.com`, Password: `password123`
   - Email: `user@example.com`, Password: `password123`

4. **Start the Server**

   Development mode (with auto-reload):

   ```bash
   npm run dev
   ```

   Production mode:

   ```bash
   npm start
   ```

   The server will run on `http://localhost:8000`

## API Endpoints

### POST /api/login

Login endpoint that accepts email and password.

**Request Body:**

```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "message": "Login successful",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "email": "admin@example.com"
  }
}
```

### GET /api/verify

Verify JWT token (optional endpoint).

**Headers:**

```
Authorization: Bearer <token>
```

## Dependencies

All dependencies are managed through `package.json`. No manual installation required.

### Production Dependencies

- `express` - Web framework
- `cors` - CORS middleware
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `sqlite3` - Database
- `dotenv` - Environment variables

### Development Dependencies

- `nodemon` - Auto-reload development server

## Database

The application uses SQLite database (`database.sqlite`). The database file is created automatically on first run. Tables are created automatically in `server.js`.

## Troubleshooting

**Port already in use:**

- Change `PORT` in `.env` file
- Update frontend API URL accordingly

**Database errors:**

- Delete `database.sqlite` and run `npm run seed` again

**Dependencies issues:**

```bash
rm -rf node_modules package-lock.json
npm install
```

