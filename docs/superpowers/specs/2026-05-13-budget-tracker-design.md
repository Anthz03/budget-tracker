# Budget Tracker — Design Spec

**Date:** 2026-05-13
**Status:** Approved for implementation planning

## Summary

A personal, single-user budget tracker web app. Modern responsive dashboard with transactions, per-category budgets, savings goals, and recurring expenses. Fixed currency: Philippine Peso (₱). Persists to browser localStorage — no backend, no auth.

## Goals

- Track income and expenses with categories, dates, notes
- Set per-category monthly budgets and visualize progress
- Define savings goals with target amount and deadline
- Maintain recurring-expense templates and mark them paid
- View spending analytics (donut chart, income-vs-expense bars, recent activity)
- Filter transactions by date and category
- Dark / light mode
- Mobile-friendly responsive layout
- Persist all data across refreshes (localStorage)

## Non-goals (YAGNI)

- Authentication or multi-user
- Multi-currency / FX conversion
- Cloud sync / backend
- CSV / PDF export (JSON export only, via Settings)
- Notifications / reminders
- Investment / asset tracking

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build / dev server | Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| Routing | react-router-dom |
| State | React Context + `useReducer` |
| Persistence | `localStorage` (single root key `budgetTracker:v1`) |
| Language | JavaScript (JSX). No TypeScript. |

## Visual system

**Palette — white + blue.**

| Token | Light | Dark |
|---|---|---|
| Background | `#FFFFFF` / `slate-50` | `#0F172A` (`slate-900`) |
| Surface | `white/70` glass | `slate-800/50` glass |
| Border | `blue-100` | `blue-500/20` |
| Text primary | `slate-900` | `slate-50` |
| Text secondary | `slate-600` | `slate-400` |
| Accent | `blue-600` (`#2563EB`) | `blue-400` (`#60A5FA`) |
| Accent hover | `blue-500` | `blue-300` |
| Accent fill | `blue-100` | `blue-500/15` |
| Warning | `amber-500` | `amber-400` |
| Danger | `red-500` | `red-400` |

**Glassmorphism:** `bg-white/70 backdrop-blur-md border border-blue-100 shadow-sm` (light) / `bg-slate-800/50 backdrop-blur-md border border-blue-500/20` (dark). Applied to KPI cards, modals, dashboard widgets.

**Charts:** primary series uses blue gradient `blue-300 → blue-700`; secondary `slate-300`; over-budget warnings `red-400`.

**Animations (Framer Motion):**
- Route transitions: fade + 8px slide
- Transaction rows: stagger fade-in on mount
- Modals: scale 0.95 → 1 + fade
- KPI values: count-up on change

**Mobile:** sidebar collapses to bottom tab bar at `md` breakpoint (`< 768px`). Cards stack in single column. Modals become full-screen sheets.

## Information architecture

Sidebar shell. Persistent left navigation on desktop (≥ md). Collapses to bottom tab bar on mobile.

| Route | Page | Purpose |
|---|---|---|
| `/` | Dashboard | Month-to-date KPIs, charts, recent activity, budget & goal previews |
| `/transactions` | Transactions | Full list, filters, add / edit / delete |
| `/budgets` | Budgets | Per-category monthly budgets with progress bars |
| `/goals` | Goals | Savings goals: target amount, deadline, contribute action, progress ring |
| `/recurring` | Recurring | Templates list, "due in X days," mark-paid action |
| `/settings` | Settings | Theme toggle, JSON export / import, reset data |

Topbar (above content): month selector (← Mar 2026 →), theme toggle, "+ Add" quick-create button.

## Data model

Single localStorage key: `budgetTracker:v1`. Value is a JSON object.

```js
{
  version: 1,
  transactions: [
    {
      id: string,                          // uuid
      type: 'income' | 'expense',
      amount: number,                      // positive, stored in ₱
      categoryId: string,
      note: string,                        // optional, default ''
      date: string                         // ISO date, e.g. '2026-05-13'
    }
  ],
  categories: [
    {
      id: string,
      name: string,
      icon: string,                        // Lucide icon name
      color: string,                       // tailwind color token, e.g. 'blue-500'
      type: 'income' | 'expense'
    }
  ],
  budgets: [
    {
      id: string,
      categoryId: string,                  // unique per category
      monthlyLimit: number                 // in ₱
    }
  ],
  goals: [
    {
      id: string,
      name: string,
      target: number,                      // in ₱
      saved: number,                       // in ₱
      deadline: string | null,             // ISO date or null
      icon: string                         // Lucide icon name
    }
  ],
  recurring: [
    {
      id: string,
      name: string,
      amount: number,                      // in ₱
      categoryId: string,
      frequency: 'weekly' | 'monthly',
      nextDue: string,                     // ISO date
      lastPaid: string | null              // ISO date or null
    }
  ],
  settings: {
    theme: 'light' | 'dark'
  }
}
```

**Seed on first run:** default expense categories (Food, Transport, Bills, Shopping, Entertainment, Health, Other) and income categories (Salary, Freelance, Other). Theme defaults to `light`.

**Migration:** `version` field reserved for future migrations. On load, if missing or older, run migration in `lib/storage.js`.

## Component architecture

```
src/
├── main.jsx
├── App.jsx                                  // routes + providers
├── index.css                                // tailwind imports, font, base
│
├── context/
│   ├── BudgetContext.jsx                    // provider, exposes state + dispatch
│   └── reducer.js                           // pure reducer, all actions
│
├── hooks/
│   ├── useLocalStorage.js                   // load/save state ↔ localStorage
│   ├── useFilteredTransactions.js           // date/category/type/search filter
│   ├── useMonthlySummary.js                 // memoized KPIs for a month
│   └── useTheme.js                          // toggle dark class on <html>
│
├── layouts/
│   └── AppShell.jsx                         // sidebar + topbar + <Outlet/>
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   ├── Budgets.jsx
│   ├── Goals.jsx
│   ├── Recurring.jsx
│   └── Settings.jsx
│
├── components/
│   ├── ui/
│   │   ├── GlassCard.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Select.jsx
│   │   ├── Modal.jsx
│   │   ├── Toggle.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── ProgressRing.jsx
│   │   ├── Badge.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── charts/
│   │   ├── SpendingDonut.jsx                // expense breakdown by category
│   │   ├── IncomeExpenseBar.jsx             // last 6 months bar chart
│   │   └── TrendLine.jsx                    // cumulative balance line
│   │
│   ├── nav/
│   │   ├── Sidebar.jsx
│   │   ├── BottomTabs.jsx
│   │   ├── Topbar.jsx
│   │   └── MonthSwitcher.jsx
│   │
│   ├── transactions/
│   │   ├── TransactionForm.jsx
│   │   ├── TransactionList.jsx
│   │   ├── TransactionRow.jsx
│   │   └── Filters.jsx
│   │
│   ├── budgets/
│   │   ├── BudgetCard.jsx
│   │   └── BudgetForm.jsx
│   │
│   ├── goals/
│   │   ├── GoalCard.jsx
│   │   └── GoalForm.jsx
│   │
│   └── recurring/
│       ├── RecurringRow.jsx
│       └── RecurringForm.jsx
│
└── lib/
    ├── format.js                            // formatPHP(amount), formatDate(iso)
    ├── seed.js                              // default categories
    ├── storage.js                           // load/save/migrate
    ├── id.js                                // uuid helper
    └── recurring.js                         // computeNextDue(frequency, from)
```

## State and actions

`BudgetContext` exposes `{ state, dispatch }`. Reducer handles:

| Action | Payload |
|---|---|
| `TRANSACTION_ADD` | full transaction |
| `TRANSACTION_UPDATE` | `{ id, patch }` |
| `TRANSACTION_DELETE` | `{ id }` |
| `CATEGORY_ADD` / `UPDATE` / `DELETE` | category |
| `BUDGET_UPSERT` | `{ categoryId, monthlyLimit }` (insert or update) |
| `BUDGET_DELETE` | `{ id }` |
| `GOAL_ADD` / `UPDATE` / `DELETE` | goal |
| `GOAL_CONTRIBUTE` | `{ id, amount }` (also creates an expense transaction in a "Savings" category) |
| `RECURRING_ADD` / `UPDATE` / `DELETE` | recurring template |
| `RECURRING_MARK_PAID` | `{ id }` — creates a transaction, sets `lastPaid`, advances `nextDue` |
| `SETTINGS_UPDATE` | `{ patch }` |
| `STATE_REPLACE` | full state (used by import / reset) |

`useLocalStorage` subscribes to the provider and writes the full state on every change (debounced 200 ms).

## Key flows

**Add transaction.** Topbar "+ Add" or page-level button → modal → form (type, amount, category, date, note) → validate (amount > 0, category required, date required) → dispatch `TRANSACTION_ADD` → modal closes → row animates into the list.

**Edit / delete transaction.** Row menu (`⋯`) → "Edit" opens modal pre-filled; "Delete" opens confirm dialog → dispatch.

**Filter transactions.** `<Filters/>` exposes date range (preset: This month / Last month / Last 3 months / Custom), category multiselect, type toggle, free-text search across notes. Filters live in URL search params so they survive refresh.

**Per-category budget progress.** For each budget, sum current-month expenses where `categoryId` matches. Percent = `spent / monthlyLimit`. Bar color: blue ≤ 0.8, amber 0.8–1.0, red > 1.0. Cards on `/budgets` and a compact preview on Dashboard.

**Savings goal contribute.** "Contribute" button on a `GoalCard` → amount modal → dispatch `GOAL_CONTRIBUTE`. Increments `saved`; also creates an expense transaction in a seeded "Savings" category so the money is reflected as outflow from the main balance.

**Mark recurring paid.** Row "Mark paid" button → dispatch `RECURRING_MARK_PAID` → creates a transaction dated today, updates `lastPaid = today`, advances `nextDue` via `computeNextDue(frequency, today)`.

**Theme toggle.** Toggle in topbar → `SETTINGS_UPDATE { theme }` → `useTheme` sets/removes `dark` class on `<html>` → Tailwind picks up.

**Settings export / import.** Export downloads the full state as `budget-tracker-backup.json`. Import accepts a JSON file, validates the shape, dispatches `STATE_REPLACE`. Reset clears localStorage and reseeds.

## Dashboard layout (the home page)

Grid, top to bottom:

1. **Row of 4 KPI cards** — Balance, Income (this month), Expenses (this month), Savings rate (this month)
2. **Two-column charts row** — Spending donut (left), Income-vs-expense bar over last 6 months (right)
3. **Two-column lower row** — Recent transactions (last 5, link to all), Budget progress preview (top 3 by usage %)
4. **Goals preview strip** — horizontal scroll of GoalCards

On mobile each row collapses to a single column.

## FEATURES.md tracker

Created at project root. Maintained throughout implementation. Format:

```markdown
# Features

## Planned
- [ ] Feature description

## In Progress
- [ ] Feature description

## Completed
- [x] Feature description — YYYY-MM-DD
```

When a feature is completed: remove from Planned/In Progress, add to Completed with today's date, check the box. This is a working document; the implementation plan will seed its initial content.

## Testing strategy

Light. This is a small client-only personal app — no automated test suite required by the user. Manual smoke testing of each flow on desktop and mobile widths. If we want to add tests later, Vitest + React Testing Library would fit naturally; out of scope for v1.

## Open questions

None.

## Acceptance criteria

- App runs with `npm install && npm run dev`
- All 6 pages render and navigate via sidebar (desktop) / bottom tabs (mobile)
- Adding/editing/deleting a transaction updates list, KPIs, and charts immediately and survives refresh
- Per-category budget progress reflects current-month expenses with correct color thresholds
- Goals can be created and contributed to; contribution creates a "Savings" transaction
- Recurring template can be created and marked paid; transaction appears and `nextDue` advances
- Date and category filters work on transactions and persist via URL params
- Dark/light toggle works and persists
- JSON export/import round-trips identical state
- Layout is usable on a 375px-wide viewport
- `FEATURES.md` exists and reflects current implementation status
