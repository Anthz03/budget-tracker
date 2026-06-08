# Features

Living progress tracker for the Budget Tracker app.

## Planned Features

- [ ] Payment Methods / Cards Management
- [ ] Transfer Between Accounts
- [ ] Transaction Source Selection
- [ ] Account Balance Dashboard

## In Progress

_(none)_

## Completed

- [x] Project scaffolding (Vite + React + Tailwind) — 2026-05-13
- [x] State management & localStorage persistence — 2026-05-14
- [x] UI primitives (GlassCard, Button, Input, Select, Modal, Toggle, ProgressBar, ProgressRing, Badge, EmptyState) — 2026-05-14
- [x] App shell with sidebar / bottom tabs + topbar + routing — 2026-05-14
- [x] Dark / light mode toggle — 2026-05-14
- [x] Transactions: add / edit / delete with date, category, amount, note — 2026-05-14
- [x] Transaction filters (date range, category, type, search) persisted in URL — 2026-05-14
- [x] Per-category monthly budgets with progress bars — 2026-05-14
- [x] Savings goals with target amount, deadline, contribute action — 2026-05-14
- [x] Recurring expenses with mark-paid flow — 2026-05-14
- [x] Dashboard KPIs and charts (donut, bars, trend) — 2026-05-14
- [x] Settings: JSON export / import / reset — 2026-05-14
- [x] Mobile-responsive layout — 2026-05-14
- [x] Simple REST API Backend (Node + Express + Prisma + SQLite) — 2026-05-24
- [x] JWT Authentication — 2026-05-24
- [x] User Registration (`POST /api/auth/register`) — 2026-05-24
- [x] User Login (`POST /api/auth/login`) — 2026-05-24
- [x] Protected Route `/me` (`GET /api/auth/me`) — 2026-05-24
- [x] Settings page wired to auth backend (login / register / logout / session rehydrate) — 2026-05-24
- [x] Dedicated `/login` and `/register` pages with full route protection (app gates behind auth) — 2026-05-24
- [x] Per-user budget data isolation (localStorage namespaced by user id, provider remounts on user change) — 2026-05-24
