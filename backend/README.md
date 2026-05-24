# Budget Tracker — Backend

A minimal Node + Express REST API providing JWT authentication for the Budget Tracker frontend.

Stack: **Node.js · Express · Prisma · SQLite · JWT · bcrypt**

The backend is intentionally tiny — registration, login, and one protected route. No refresh tokens, no OAuth, no email verification.

---

## 1. Setup

From the repository root:

```bash
cd backend
npm install
```

Copy the example env file and edit it if you want a different port or secret:

```bash
cp .env.example .env
```

`.env` contents:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="dev-secret-change-me-in-production"
PORT=5000
```

> **Use a long, random `JWT_SECRET` in production.** A quick one-liner:
> `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

---

## 2. Prisma — create the database

Run the first migration. This creates `prisma/dev.db` (SQLite file) and the `User` table:

```bash
npx prisma migrate dev --name init
```

Useful follow-up commands:

| Command | What it does |
| --- | --- |
| `npx prisma generate` | Regenerate the Prisma Client after editing `schema.prisma` |
| `npx prisma migrate dev --name <name>` | Create + apply a new migration |
| `npx prisma studio` | Open a GUI to browse the database |

---

## 3. Run the server

Development (auto-reloads on file change, requires Node 18+):

```bash
npm run dev
```

Production-style:

```bash
npm start
```

You should see:

```
Backend listening on http://localhost:5000
```

Healthcheck: `GET http://localhost:5000/health` → `{ "status": "ok" }`

---

## 4. API Reference

Base URL: `http://localhost:5000/api/auth`

### POST `/register`

Create a new account.

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Kyle","email":"kyle@email.com","password":"password123"}'
```

Response `201`:

```json
{ "message": "User registered successfully" }
```

Errors:
- `400` — missing field, invalid email, password under 6 chars
- `409` — email already registered

### POST `/login`

Exchange credentials for a JWT.

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"kyle@email.com","password":"password123"}'
```

Response `200`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": 1, "name": "Kyle", "email": "kyle@email.com" }
}
```

Errors:
- `400` — missing email or password
- `401` — invalid credentials

### GET `/me` *(protected)*

Returns the authenticated user's profile.

```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <token-from-login>"
```

Response `200`:

```json
{ "id": 1, "name": "Kyle", "email": "kyle@email.com" }
```

Errors:
- `401` — missing, malformed, or expired token

---

## 5. Testing JWT manually

1. Register a user (POST `/register`).
2. Log in (POST `/login`) — copy the `token` from the response.
3. Call `/me` with header `Authorization: Bearer <token>`.
4. Try `/me` without the header → expect `401 Missing or malformed Authorization header`.
5. Try `/me` with a garbage token → expect `401 Invalid or expired token`.

To inspect a token's contents, paste it into [jwt.io](https://jwt.io).

---

## 6. Folder Structure

```
backend/
├─ prisma/
│  └─ schema.prisma          # DB schema (User model)
├─ src/
│  ├─ config/
│  │  └─ db.js               # Shared PrismaClient instance
│  ├─ controllers/
│  │  └─ auth.controller.js  # HTTP-layer handlers, input validation
│  ├─ middleware/
│  │  └─ auth.middleware.js  # JWT verification
│  ├─ routes/
│  │  └─ auth.routes.js      # /api/auth/* routing
│  ├─ services/
│  │  └─ auth.service.js     # Business logic (bcrypt, jwt, DB calls)
│  ├─ app.js                 # Express app, middleware, error handler
│  └─ server.js              # Loads env, starts server
├─ .env.example
├─ .gitignore
├─ package.json
└─ README.md
```

The split keeps each layer doing one job:

- **Routes** map URLs to controllers.
- **Controllers** parse input + shape responses.
- **Services** hold the actual logic (hashing, DB, signing tokens).
- **Middleware** runs before controllers to enforce auth.
