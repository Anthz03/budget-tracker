# Deployment Guide

Frontend → **Vercel**. Backend → **Render**. Both have generous free tiers.

> **Heads up:** Render's free Web Service tier does NOT include persistent
> disk storage. Your SQLite database file survives within a single deploy,
> but is wiped on every cold start (the service sleeps after 15 min of inactivity)
> and every redeploy. See "Persistence options" at the bottom of this file
> for fixes when you outgrow that.

---

## 1. Deploy the backend (Render)

### a. Push the repo to GitHub
You've already done this — the latest is on `release/v1.0`.

### b. Sign up at https://render.com (use GitHub OAuth — easiest)

### c. Create the web service
Two paths — pick one:

**Option A — Blueprint (one-click, uses `render.yaml`):**
1. Render dashboard → **New +** → **Blueprint**.
2. Connect the `Budget-Tracker` repo, branch `release/v1.0`.
3. Render reads `render.yaml`, shows the service. Click **Apply**.
4. When prompted, set `CORS_ORIGIN` to a placeholder (you don't know the
   Vercel URL yet) — e.g. `*`. We'll tighten it after the frontend is up.
5. `JWT_SECRET` is auto-generated. ✅

**Option B — Manual:**
1. Render dashboard → **New +** → **Web Service** → connect the repo.
2. Settings:
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free
3. Environment variables (Settings → Environment):
   - `DATABASE_URL` = `file:./prisma/dev.db`
   - `JWT_SECRET` = a long random string (`openssl rand -hex 32` works)
   - `CORS_ORIGIN` = `*` for now (tighten later)
4. Deploy.

### d. Verify
Render gives you a URL like `https://budget-tracker-backend.onrender.com`.

```bash
curl https://budget-tracker-backend.onrender.com/health
# → {"status":"ok"}
```

**Save this URL** — the frontend needs it.

---

## 2. Deploy the frontend (Vercel)

### a. Sign up at https://vercel.com (GitHub OAuth)

### b. Import the repo
1. Vercel dashboard → **Add New** → **Project**.
2. Pick the `Budget-Tracker` repo.
3. **Framework Preset**: Vite (auto-detected — leave as-is).
4. **Root Directory**: `./` (the repo root — leave as-is).
5. **Build & Output Settings**: leave the defaults
   (`npm run build` → `dist`).
6. **Branch**: `release/v1.0` (or whatever branch you want to deploy from).

### c. Set the environment variable
Before clicking Deploy, expand **Environment Variables** and add:

| Name | Value |
|---|---|
| `VITE_API_URL` | `https://budget-tracker-backend.onrender.com` *(your Render URL)* |

Apply to **Production**, **Preview**, and **Development**.

### d. Deploy
Click **Deploy**. ~30s later you get a URL like
`https://budget-tracker.vercel.app`.

---

## 3. Tighten CORS

Now that you know the Vercel URL, go back to Render → your backend →
**Environment** → edit `CORS_ORIGIN` to the Vercel URL:

```
CORS_ORIGIN=https://budget-tracker.vercel.app
```

Save → Render redeploys automatically (~1 min). Done.

---

## 4. Test end-to-end

1. Open your Vercel URL.
2. You should be redirected to `/login`.
3. Hit **Create one** → register a new account.
4. You should land on the dashboard.
5. Add a transaction, then log out and back in — data should persist
   (until Render sleeps; see below).

---

## Persistence options (when SQLite-on-free-Render isn't enough)

The auth and budget data live in SQLite. On Render free tier, this file
is in the container's ephemeral filesystem.

### Option 1 — Render Postgres (free for 90 days, then $7/mo)
1. Render → **New +** → **PostgreSQL** → Free plan.
2. Copy the **Internal Database URL**.
3. In your backend service → Environment → change `DATABASE_URL` to that URL.
4. Edit `backend/prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"   // was "sqlite"
     url      = env("DATABASE_URL")
   }
   ```
5. Delete `backend/prisma/migrations/` locally and re-run
   `npx prisma migrate dev --name init` once locally against the new DB
   (Render's `npm run build` will then run `prisma migrate deploy` on every deploy).
6. Commit + push. Render auto-redeploys.

### Option 2 — Render Starter plan + persistent disk ($7/mo)
1. Upgrade the service to Starter.
2. Add a Disk (Settings → Disks) — 1 GB, mount path `/var/data`.
3. Change `DATABASE_URL` to `file:/var/data/dev.db`.
4. Redeploy. Now your SQLite file lives on the persistent volume.

### Option 3 — Turso (SQLite-compatible cloud, free tier generous)
Requires switching the Prisma driver to `@prisma/adapter-libsql`. Slightly
more involved than the two above; ask for instructions if you want this path.

---

## Updating after deploy

Every push to the branch Vercel/Render are watching auto-redeploys both.
- Vercel: ~30s build.
- Render free tier: ~2-3 min build + the cold-start delay on next request.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Frontend loads but login does nothing, console says CORS error | `CORS_ORIGIN` doesn't include your Vercel URL | Update env var on Render, redeploy |
| `Could not reach the server` toast in the UI | Backend sleeping (cold start) or `VITE_API_URL` wrong | Wait 30-60s and retry; verify Vercel env var |
| 500 error on `/api/auth/login` after redeploy | DB file was wiped | See Persistence options above |
| `prisma/dev.db: SQLITE_READONLY` in Render logs | Render filesystem is read-only outside the working dir; the build script writes the DB there but a redeploy resets it | Move to Postgres (Option 1) |
| Vercel deep links (`/transactions`) return 404 | `vercel.json` missing or wrong | Confirm `vercel.json` at repo root with the SPA rewrite |
