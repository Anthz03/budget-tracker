# Budget Tracker Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-user personal budget tracker web app with dashboard, transactions, per-category budgets, savings goals, recurring expenses, dark/light mode, glassmorphism UI, and localStorage persistence.

**Architecture:** React SPA scaffolded with Vite. Styling via Tailwind CSS using a white + blue palette. Global state via React Context + `useReducer`, synced to `localStorage` under a single root key `budgetTracker:v1`. Recharts for analytics, Framer Motion for transitions, Lucide React for icons, react-router-dom for routing. No backend, no auth, fixed currency ₱ (PHP).

**Tech Stack:** React 18, Vite, Tailwind CSS, react-router-dom, Recharts, Framer Motion, Lucide React, JavaScript (JSX).

**Testing strategy:** Per spec, no automated test suite. Each task ends with a manual verification step in the browser. The dev server (`npm run dev`) runs throughout implementation.

---

## File Structure

```
Budget-Tracker/
├── FEATURES.md                          # progress tracker
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   ├── BudgetContext.jsx
    │   └── reducer.js
    ├── hooks/
    │   ├── useLocalStorage.js
    │   ├── useFilteredTransactions.js
    │   ├── useMonthlySummary.js
    │   └── useTheme.js
    ├── layouts/
    │   └── AppShell.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Transactions.jsx
    │   ├── Budgets.jsx
    │   ├── Goals.jsx
    │   ├── Recurring.jsx
    │   └── Settings.jsx
    ├── components/
    │   ├── ui/        (GlassCard, Button, Input, Select, Modal, Toggle, ProgressBar, ProgressRing, Badge, EmptyState)
    │   ├── charts/    (SpendingDonut, IncomeExpenseBar)
    │   ├── nav/       (Sidebar, BottomTabs, Topbar, MonthSwitcher)
    │   ├── transactions/ (TransactionForm, TransactionList, TransactionRow, Filters)
    │   ├── budgets/   (BudgetCard, BudgetForm)
    │   ├── goals/     (GoalCard, GoalForm)
    │   └── recurring/ (RecurringRow, RecurringForm)
    └── lib/
        ├── format.js
        ├── seed.js
        ├── storage.js
        ├── id.js
        └── recurring.js
```

---

## Phase 1 — Project Scaffolding

### Task 1: Initialize git and Vite React project

**Files:**
- Create: project files via `npm create vite`
- Create: `.gitignore`

- [ ] **Step 1: Initialize git in the working directory**

Run from `C:\Users\honey\OneDrive\Desktop\Budget-Tracker`:

```bash
git init
git add docs/ instructions.md
git commit -m "chore: import spec and instructions"
```

- [ ] **Step 2: Scaffold a Vite React project into the current directory**

Run:

```bash
npm create vite@latest . -- --template react
```

When prompted "Current directory is not empty…", choose **"Ignore files and continue"**.

- [ ] **Step 3: Install dependencies**

```bash
npm install
npm install react-router-dom recharts framer-motion lucide-react
npm install -D tailwindcss@3 postcss autoprefixer
```

- [ ] **Step 4: Verify dev server runs**

```bash
npm run dev
```

Expected: Vite prints `Local: http://localhost:5173/`. Open it in the browser → see the default Vite + React page. Leave the dev server running for subsequent tasks (in a separate terminal); restart only when explicitly instructed.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "chore: scaffold vite react project with dependencies"
```

---

### Task 2: Configure Tailwind CSS

**Files:**
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Modify: `src/index.css`

- [ ] **Step 1: Initialize Tailwind config**

```bash
npx tailwindcss init -p
```

This creates `tailwind.config.js` and `postcss.config.js`.

- [ ] **Step 2: Replace `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(37, 99, 235, 0.08)',
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 3: Replace `src/index.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html, body, #root {
    height: 100%;
  }
  body {
    @apply font-sans antialiased bg-slate-50 text-slate-900;
    @apply dark:bg-slate-950 dark:text-slate-100;
    background-image:
      radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.10) 0px, transparent 50%),
      radial-gradient(at 100% 100%, rgba(37, 99, 235, 0.08) 0px, transparent 50%);
    background-attachment: fixed;
  }
}

@layer components {
  .glass {
    @apply bg-white/70 backdrop-blur-md border border-brand-100 shadow-glass rounded-2xl;
    @apply dark:bg-slate-800/50 dark:border-brand-500/20;
  }
  .glass-strong {
    @apply bg-white/90 backdrop-blur-lg border border-brand-100 shadow-glass rounded-2xl;
    @apply dark:bg-slate-800/80 dark:border-brand-500/20;
  }
}
```

- [ ] **Step 4: Replace `src/App.jsx` with a minimal check**

```jsx
export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass p-8">
        <h1 className="text-2xl font-bold text-brand-600">Tailwind + Glass OK</h1>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Delete `src/App.css`**

```bash
rm src/App.css
```

- [ ] **Step 6: Verify in browser**

Refresh `http://localhost:5173/`. Expected: white background with subtle blue radial tint, centered glass card with "Tailwind + Glass OK" in blue text.

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "feat: configure tailwind with brand palette and glass utilities"
```

---

### Task 3: Create FEATURES.md tracker

**Files:**
- Create: `FEATURES.md`

- [ ] **Step 1: Create `FEATURES.md`**

```markdown
# Features

Living progress tracker for the Budget Tracker app. Updated as features ship.

## Planned

- [ ] State management & localStorage persistence
- [ ] UI primitives (GlassCard, Button, Input, Select, Modal, Toggle, ProgressBar, ProgressRing, Badge, EmptyState)
- [ ] App shell with sidebar / bottom tabs + topbar + routing
- [ ] Dark / light mode toggle
- [ ] Transactions: add / edit / delete with date, category, amount, note
- [ ] Transaction filters (date range, category, type, search) persisted in URL
- [ ] Per-category monthly budgets with progress bars
- [ ] Savings goals with target amount, deadline, contribute action
- [ ] Recurring expenses with mark-paid flow
- [ ] Dashboard KPIs and charts (donut, bars, trend)
- [ ] Settings: JSON export / import / reset
- [ ] Mobile-responsive layout

## In Progress

_(none yet)_

## Completed

- [x] Project scaffolding (Vite + React + Tailwind) — 2026-05-13
```

- [ ] **Step 2: Commit**

```bash
git add FEATURES.md
git commit -m "docs: add FEATURES.md progress tracker"
```

---

## Phase 2 — Foundation: state and persistence

### Task 4: Library helpers (id, format, seed)

**Files:**
- Create: `src/lib/id.js`
- Create: `src/lib/format.js`
- Create: `src/lib/seed.js`

- [ ] **Step 1: Create `src/lib/id.js`**

```js
export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
```

- [ ] **Step 2: Create `src/lib/format.js`**

```js
const PHP = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPHP(amount) {
  const n = Number(amount) || 0;
  return PHP.format(n);
}

export function formatPHPShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 1_000_000) return '₱' + (n / 1_000_000).toFixed(1) + 'M';
  if (Math.abs(n) >= 1_000)     return '₱' + (n / 1_000).toFixed(1) + 'k';
  return PHP.format(n);
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatMonth(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'long' });
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function monthKey(iso) {
  return iso.slice(0, 7); // 'YYYY-MM'
}

export function daysBetween(fromIso, toIso) {
  const a = new Date(fromIso);
  const b = new Date(toIso);
  return Math.round((b - a) / 86_400_000);
}
```

- [ ] **Step 3: Create `src/lib/seed.js`**

```js
import { uid } from './id';

export function seedCategories() {
  return [
    { id: uid(), name: 'Food',          icon: 'UtensilsCrossed', color: 'brand-500',  type: 'expense' },
    { id: uid(), name: 'Transport',     icon: 'Car',             color: 'brand-400',  type: 'expense' },
    { id: uid(), name: 'Bills',         icon: 'Receipt',         color: 'brand-600',  type: 'expense' },
    { id: uid(), name: 'Shopping',      icon: 'ShoppingBag',     color: 'brand-300',  type: 'expense' },
    { id: uid(), name: 'Entertainment', icon: 'Music',           color: 'brand-700',  type: 'expense' },
    { id: uid(), name: 'Health',        icon: 'HeartPulse',      color: 'brand-500',  type: 'expense' },
    { id: uid(), name: 'Savings',       icon: 'PiggyBank',       color: 'brand-600',  type: 'expense' },
    { id: uid(), name: 'Other',         icon: 'Circle',          color: 'slate-400',  type: 'expense' },
    { id: uid(), name: 'Salary',        icon: 'Briefcase',       color: 'brand-600',  type: 'income'  },
    { id: uid(), name: 'Freelance',     icon: 'Laptop',          color: 'brand-500',  type: 'income'  },
    { id: uid(), name: 'Other Income',  icon: 'Coins',           color: 'brand-400',  type: 'income'  },
  ];
}

export function seedState() {
  return {
    version: 1,
    transactions: [],
    categories: seedCategories(),
    budgets: [],
    goals: [],
    recurring: [],
    settings: { theme: 'light' },
  };
}
```

- [ ] **Step 4: Commit**

```bash
git add src/lib/
git commit -m "feat: add id, format, and seed helpers"
```

---

### Task 5: Storage helpers (load/save/migrate)

**Files:**
- Create: `src/lib/storage.js`

- [ ] **Step 1: Create `src/lib/storage.js`**

```js
import { seedState } from './seed';

const KEY = 'budgetTracker:v1';
const CURRENT_VERSION = 1;

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    return migrate(parsed);
  } catch (err) {
    console.error('Failed to load state, reseeding:', err);
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}

export function clearState() {
  localStorage.removeItem(KEY);
}

function migrate(state) {
  if (!state || typeof state !== 'object') return seedState();
  if (!state.version) state.version = CURRENT_VERSION;
  state.transactions = state.transactions || [];
  state.categories   = state.categories   || seedState().categories;
  state.budgets      = state.budgets      || [];
  state.goals        = state.goals        || [];
  state.recurring    = state.recurring    || [];
  state.settings     = state.settings     || { theme: 'light' };
  return state;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/storage.js
git commit -m "feat: add localStorage load/save/migrate"
```

---

### Task 6: Reducer with all actions

**Files:**
- Create: `src/context/reducer.js`

- [ ] **Step 1: Create `src/context/reducer.js`**

```js
import { uid } from '../lib/id';
import { todayISO } from '../lib/format';

export const initialActions = {
  TRANSACTION_ADD: 'TRANSACTION_ADD',
  TRANSACTION_UPDATE: 'TRANSACTION_UPDATE',
  TRANSACTION_DELETE: 'TRANSACTION_DELETE',
  CATEGORY_ADD: 'CATEGORY_ADD',
  CATEGORY_UPDATE: 'CATEGORY_UPDATE',
  CATEGORY_DELETE: 'CATEGORY_DELETE',
  BUDGET_UPSERT: 'BUDGET_UPSERT',
  BUDGET_DELETE: 'BUDGET_DELETE',
  GOAL_ADD: 'GOAL_ADD',
  GOAL_UPDATE: 'GOAL_UPDATE',
  GOAL_DELETE: 'GOAL_DELETE',
  GOAL_CONTRIBUTE: 'GOAL_CONTRIBUTE',
  RECURRING_ADD: 'RECURRING_ADD',
  RECURRING_UPDATE: 'RECURRING_UPDATE',
  RECURRING_DELETE: 'RECURRING_DELETE',
  RECURRING_MARK_PAID: 'RECURRING_MARK_PAID',
  SETTINGS_UPDATE: 'SETTINGS_UPDATE',
  STATE_REPLACE: 'STATE_REPLACE',
};

function advanceDate(iso, frequency) {
  const d = new Date(iso);
  if (frequency === 'weekly') {
    d.setDate(d.getDate() + 7);
  } else {
    d.setMonth(d.getMonth() + 1);
  }
  return d.toISOString().slice(0, 10);
}

export function reducer(state, action) {
  switch (action.type) {
    case 'TRANSACTION_ADD':
      return { ...state, transactions: [{ ...action.payload, id: action.payload.id || uid() }, ...state.transactions] };

    case 'TRANSACTION_UPDATE':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload.patch } : t
        ),
      };

    case 'TRANSACTION_DELETE':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload.id) };

    case 'CATEGORY_ADD':
      return { ...state, categories: [...state.categories, { ...action.payload, id: action.payload.id || uid() }] };

    case 'CATEGORY_UPDATE':
      return {
        ...state,
        categories: state.categories.map(c =>
          c.id === action.payload.id ? { ...c, ...action.payload.patch } : c
        ),
      };

    case 'CATEGORY_DELETE':
      return { ...state, categories: state.categories.filter(c => c.id !== action.payload.id) };

    case 'BUDGET_UPSERT': {
      const { categoryId, monthlyLimit } = action.payload;
      const existing = state.budgets.find(b => b.categoryId === categoryId);
      if (existing) {
        return {
          ...state,
          budgets: state.budgets.map(b =>
            b.categoryId === categoryId ? { ...b, monthlyLimit } : b
          ),
        };
      }
      return { ...state, budgets: [...state.budgets, { id: uid(), categoryId, monthlyLimit }] };
    }

    case 'BUDGET_DELETE':
      return { ...state, budgets: state.budgets.filter(b => b.id !== action.payload.id) };

    case 'GOAL_ADD':
      return { ...state, goals: [...state.goals, { ...action.payload, id: action.payload.id || uid(), saved: action.payload.saved || 0 }] };

    case 'GOAL_UPDATE':
      return {
        ...state,
        goals: state.goals.map(g => (g.id === action.payload.id ? { ...g, ...action.payload.patch } : g)),
      };

    case 'GOAL_DELETE':
      return { ...state, goals: state.goals.filter(g => g.id !== action.payload.id) };

    case 'GOAL_CONTRIBUTE': {
      const { id, amount } = action.payload;
      const savingsCat = state.categories.find(c => c.name === 'Savings' && c.type === 'expense');
      const goals = state.goals.map(g => (g.id === id ? { ...g, saved: (g.saved || 0) + amount } : g));
      const tx = {
        id: uid(),
        type: 'expense',
        amount,
        categoryId: savingsCat ? savingsCat.id : null,
        note: `Contribution: ${state.goals.find(g => g.id === id)?.name || 'Goal'}`,
        date: todayISO(),
      };
      return { ...state, goals, transactions: [tx, ...state.transactions] };
    }

    case 'RECURRING_ADD':
      return { ...state, recurring: [...state.recurring, { ...action.payload, id: action.payload.id || uid(), lastPaid: null }] };

    case 'RECURRING_UPDATE':
      return {
        ...state,
        recurring: state.recurring.map(r => (r.id === action.payload.id ? { ...r, ...action.payload.patch } : r)),
      };

    case 'RECURRING_DELETE':
      return { ...state, recurring: state.recurring.filter(r => r.id !== action.payload.id) };

    case 'RECURRING_MARK_PAID': {
      const { id } = action.payload;
      const r = state.recurring.find(x => x.id === id);
      if (!r) return state;
      const today = todayISO();
      const tx = {
        id: uid(),
        type: 'expense',
        amount: r.amount,
        categoryId: r.categoryId,
        note: r.name,
        date: today,
      };
      const recurring = state.recurring.map(x =>
        x.id === id ? { ...x, lastPaid: today, nextDue: advanceDate(today, x.frequency) } : x
      );
      return { ...state, recurring, transactions: [tx, ...state.transactions] };
    }

    case 'SETTINGS_UPDATE':
      return { ...state, settings: { ...state.settings, ...action.payload.patch } };

    case 'STATE_REPLACE':
      return { ...action.payload };

    default:
      return state;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/context/reducer.js
git commit -m "feat: add reducer with all entity actions"
```

---

### Task 7: BudgetContext + useLocalStorage

**Files:**
- Create: `src/hooks/useLocalStorage.js`
- Create: `src/context/BudgetContext.jsx`

- [ ] **Step 1: Create `src/hooks/useLocalStorage.js`**

```js
import { useEffect, useRef } from 'react';
import { saveState } from '../lib/storage';

export function usePersistedState(state) {
  const timer = useRef(null);
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => saveState(state), 200);
    return () => clearTimeout(timer.current);
  }, [state]);
}
```

- [ ] **Step 2: Create `src/context/BudgetContext.jsx`**

```jsx
import { createContext, useContext, useReducer } from 'react';
import { reducer } from './reducer';
import { loadState } from '../lib/storage';
import { usePersistedState } from '../hooks/useLocalStorage';

const BudgetCtx = createContext(null);

export function BudgetProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  usePersistedState(state);
  return (
    <BudgetCtx.Provider value={{ state, dispatch }}>
      {children}
    </BudgetCtx.Provider>
  );
}

export function useBudget() {
  const ctx = useContext(BudgetCtx);
  if (!ctx) throw new Error('useBudget must be used inside BudgetProvider');
  return ctx;
}
```

- [ ] **Step 3: Wire provider into `src/main.jsx`**

Replace the contents of `src/main.jsx` with:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { BudgetProvider } from './context/BudgetContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <BudgetProvider>
        <App />
      </BudgetProvider>
    </BrowserRouter>
  </StrictMode>,
);
```

- [ ] **Step 4: Update `src/App.jsx` to smoke-test state**

```jsx
import { useBudget } from './context/BudgetContext';

export default function App() {
  const { state } = useBudget();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass p-8 space-y-2">
        <h1 className="text-2xl font-bold text-brand-600">State loaded</h1>
        <p>Categories: {state.categories.length}</p>
        <p>Theme: {state.settings.theme}</p>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Verify in browser**

Refresh `http://localhost:5173/`. Expected: glass card shows "Categories: 11" and "Theme: light".

Open DevTools → Application → Local Storage → confirm a `budgetTracker:v1` key exists with the seeded JSON.

- [ ] **Step 6: Commit**

```bash
git add src/context/ src/hooks/useLocalStorage.js src/main.jsx src/App.jsx
git commit -m "feat: add BudgetContext with localStorage persistence"
```

---

## Phase 3 — UI primitives

### Task 8: GlassCard, Button, Input, Select

**Files:**
- Create: `src/components/ui/GlassCard.jsx`
- Create: `src/components/ui/Button.jsx`
- Create: `src/components/ui/Input.jsx`
- Create: `src/components/ui/Select.jsx`

- [ ] **Step 1: Create `src/components/ui/GlassCard.jsx`**

```jsx
export default function GlassCard({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`glass p-5 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 2: Create `src/components/ui/Button.jsx`**

```jsx
const variants = {
  primary:   'bg-brand-600 hover:bg-brand-500 text-white shadow-glass',
  secondary: 'bg-white/70 hover:bg-white border border-brand-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:border-brand-500/20',
  ghost:     'hover:bg-brand-50 text-slate-700 dark:hover:bg-slate-800 dark:text-slate-200',
  danger:    'bg-red-500 hover:bg-red-600 text-white',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-5 py-2.5 text-base rounded-xl',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-medium transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 3: Create `src/components/ui/Input.jsx`**

```jsx
export default function Input({ label, error, className = '', id, ...rest }) {
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <label htmlFor={inputId} className="block space-y-1">
      {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <input
        id={inputId}
        className={`w-full rounded-xl border border-brand-100 bg-white/80 px-3 py-2 text-sm
          placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-400
          dark:bg-slate-800/60 dark:border-brand-500/20 dark:text-slate-100
          ${error ? 'border-red-400 focus:ring-red-300' : ''} ${className}`}
        {...rest}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}
```

- [ ] **Step 4: Create `src/components/ui/Select.jsx`**

```jsx
export default function Select({ label, options = [], className = '', id, ...rest }) {
  const selectId = id || `sel-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <label htmlFor={selectId} className="block space-y-1">
      {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <select
        id={selectId}
        className={`w-full rounded-xl border border-brand-100 bg-white/80 px-3 py-2 text-sm
          focus:outline-none focus:ring-2 focus:ring-brand-500/40
          dark:bg-slate-800/60 dark:border-brand-500/20 dark:text-slate-100 ${className}`}
        {...rest}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add GlassCard, Button, Input, Select primitives"
```

---

### Task 9: Modal, Toggle, ProgressBar, ProgressRing, Badge, EmptyState

**Files:**
- Create: `src/components/ui/Modal.jsx`
- Create: `src/components/ui/Toggle.jsx`
- Create: `src/components/ui/ProgressBar.jsx`
- Create: `src/components/ui/ProgressRing.jsx`
- Create: `src/components/ui/Badge.jsx`
- Create: `src/components/ui/EmptyState.jsx`

- [ ] **Step 1: Create `src/components/ui/Modal.jsx`**

```jsx
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return;
    const handler = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative w-full max-w-md glass-strong p-6"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{title}</h3>
              <button
                className="rounded-lg p-1 hover:bg-brand-50 dark:hover:bg-slate-700"
                onClick={onClose}
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">{children}</div>
            {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Create `src/components/ui/Toggle.jsx`**

```jsx
export default function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition
        ${checked ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-600'}`}
      aria-label={label}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition
          ${checked ? 'translate-x-5' : 'translate-x-0.5'}`}
      />
    </button>
  );
}
```

- [ ] **Step 3: Create `src/components/ui/ProgressBar.jsx`**

```jsx
export default function ProgressBar({ value = 0, max = 100, className = '' }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  let bar = 'bg-brand-500';
  if (pct >= 100) bar = 'bg-red-500';
  else if (pct >= 80) bar = 'bg-amber-500';
  return (
    <div className={`h-2 w-full rounded-full bg-brand-50 dark:bg-slate-700 overflow-hidden ${className}`}>
      <div
        className={`h-full ${bar} transition-all duration-500 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/ui/ProgressRing.jsx`**

```jsx
export default function ProgressRing({ value = 0, max = 100, size = 72, stroke = 8, children }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke}
          className="text-brand-100 dark:text-slate-700" fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke}
          className="text-brand-600 dark:text-brand-400 transition-all duration-700 ease-out"
          fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
        {children ?? `${Math.round(pct)}%`}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create `src/components/ui/Badge.jsx`**

```jsx
const tones = {
  brand:  'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300',
  green:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  amber:  'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  red:    'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  slate:  'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
};

export default function Badge({ tone = 'brand', children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
```

- [ ] **Step 6: Create `src/components/ui/EmptyState.jsx`**

```jsx
export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-12 px-6">
      {Icon && (
        <div className="mx-auto w-12 h-12 rounded-2xl bg-brand-50 dark:bg-slate-800 flex items-center justify-center text-brand-600 dark:text-brand-300 mb-3">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-base font-semibold">{title}</h3>
      {description && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add Modal, Toggle, ProgressBar, ProgressRing, Badge, EmptyState"
```

---

## Phase 4 — App shell, routing, theme

### Task 10: Theme hook

**Files:**
- Create: `src/hooks/useTheme.js`

- [ ] **Step 1: Create `src/hooks/useTheme.js`**

```js
import { useEffect } from 'react';
import { useBudget } from '../context/BudgetContext';

export function useTheme() {
  const { state, dispatch } = useBudget();
  const theme = state.settings.theme;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  function toggleTheme() {
    dispatch({ type: 'SETTINGS_UPDATE', payload: { patch: { theme: theme === 'dark' ? 'light' : 'dark' } } });
  }

  return { theme, toggleTheme };
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useTheme.js
git commit -m "feat: add useTheme hook for dark mode toggle"
```

---

### Task 11: Sidebar + BottomTabs

**Files:**
- Create: `src/components/nav/Sidebar.jsx`
- Create: `src/components/nav/BottomTabs.jsx`

- [ ] **Step 1: Create `src/components/nav/Sidebar.jsx`**

```jsx
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, Repeat, Settings, Sparkles } from 'lucide-react';

const links = [
  { to: '/',             label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/budgets',      label: 'Budgets',      icon: Wallet },
  { to: '/goals',        label: 'Goals',        icon: Target },
  { to: '/recurring',    label: 'Recurring',    icon: Repeat },
  { to: '/settings',     label: 'Settings',     icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 p-4 gap-2">
      <div className="flex items-center gap-2 px-3 py-2 mb-4">
        <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-glass">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <div className="font-bold text-slate-900 dark:text-white">BudgetTracker</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Personal finance</div>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition
              ${isActive
                ? 'bg-brand-600 text-white shadow-glass'
                : 'text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-slate-800'}`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
```

- [ ] **Step 2: Create `src/components/nav/BottomTabs.jsx`**

```jsx
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, Repeat } from 'lucide-react';

const tabs = [
  { to: '/',             label: 'Home',     icon: LayoutDashboard },
  { to: '/transactions', label: 'Txns',     icon: ArrowLeftRight },
  { to: '/budgets',      label: 'Budgets',  icon: Wallet },
  { to: '/goals',        label: 'Goals',    icon: Target },
  { to: '/recurring',    label: 'Recur',    icon: Repeat },
];

export default function BottomTabs() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 glass-strong rounded-none border-t flex justify-around px-2 py-2">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center text-[11px] gap-0.5 px-3 py-1 rounded-lg
            ${isActive ? 'text-brand-600' : 'text-slate-500 dark:text-slate-400'}`
          }
        >
          <Icon className="w-5 h-5" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/nav/
git commit -m "feat: add Sidebar and BottomTabs navigation"
```

---

### Task 12: MonthSwitcher + Topbar

**Files:**
- Create: `src/components/nav/MonthSwitcher.jsx`
- Create: `src/components/nav/Topbar.jsx`

- [ ] **Step 1: Create `src/components/nav/MonthSwitcher.jsx`**

```jsx
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMonth } from '../../lib/format';

export default function MonthSwitcher({ value, onChange }) {
  const date = new Date(value + '-01');
  function shift(delta) {
    const d = new Date(date);
    d.setMonth(d.getMonth() + delta);
    onChange(d.toISOString().slice(0, 7));
  }
  return (
    <div className="inline-flex items-center gap-1 glass px-2 py-1">
      <button className="p-1 rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700" onClick={() => shift(-1)} aria-label="Previous month">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-sm font-medium min-w-[120px] text-center">{formatMonth(value + '-01')}</span>
      <button className="p-1 rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700" onClick={() => shift(1)} aria-label="Next month">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/nav/Topbar.jsx`**

```jsx
import { useState } from 'react';
import { Sun, Moon, Plus } from 'lucide-react';
import Button from '../ui/Button';
import { useTheme } from '../../hooks/useTheme';

export default function Topbar({ rightSlot, onQuickAdd }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="flex items-center justify-between gap-3 px-4 md:px-6 py-4">
      <div className="flex items-center gap-3">
        {rightSlot}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        {onQuickAdd && (
          <Button onClick={onQuickAdd} size="sm">
            <Plus className="w-4 h-4" /> Add
          </Button>
        )}
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/nav/
git commit -m "feat: add MonthSwitcher and Topbar"
```

---

### Task 13: AppShell layout

**Files:**
- Create: `src/layouts/AppShell.jsx`

- [ ] **Step 1: Create `src/layouts/AppShell.jsx`**

```jsx
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from '../components/nav/Sidebar';
import BottomTabs from '../components/nav/BottomTabs';

export default function AppShell() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 min-w-0 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomTabs />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/layouts/
git commit -m "feat: add AppShell with animated route transitions"
```

---

### Task 14: Routes + page stubs

**Files:**
- Create: `src/pages/Dashboard.jsx`
- Create: `src/pages/Transactions.jsx`
- Create: `src/pages/Budgets.jsx`
- Create: `src/pages/Goals.jsx`
- Create: `src/pages/Recurring.jsx`
- Create: `src/pages/Settings.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: Create six page stubs**

Each stub has the same structure. Create `src/pages/Dashboard.jsx`:

```jsx
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';

export default function Dashboard() {
  return (
    <>
      <Topbar />
      <div className="px-4 md:px-6 pb-8">
        <GlassCard><h2 className="text-xl font-semibold">Dashboard</h2></GlassCard>
      </div>
    </>
  );
}
```

Create `src/pages/Transactions.jsx`, `src/pages/Budgets.jsx`, `src/pages/Goals.jsx`, `src/pages/Recurring.jsx`, `src/pages/Settings.jsx` with the same shape — replace `Dashboard` in both the function name and the heading with `Transactions`, `Budgets`, `Goals`, `Recurring`, `Settings` respectively.

- [ ] **Step 2: Replace `src/App.jsx`**

```jsx
import { Routes, Route } from 'react-router-dom';
import AppShell from './layouts/AppShell';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Recurring from './pages/Recurring';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budgets" element={<Budgets />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/recurring" element={<Recurring />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
```

- [ ] **Step 3: Verify in browser**

Refresh `http://localhost:5173/`. Expected:
- Desktop (≥ 768px wide): sidebar on left, page title "Dashboard" in a glass card on the right
- Click each sidebar link → URL changes and active link highlights blue; heading updates
- Theme toggle in top-right (moon icon) → click → page becomes dark; localStorage `budgetTracker:v1` shows `"theme":"dark"` after refresh
- Resize window narrower than 768px → sidebar disappears, bottom tab bar appears

- [ ] **Step 4: Update FEATURES.md**

Move "App shell with sidebar / bottom tabs + topbar + routing" and "Dark / light mode toggle" from **Planned** to **Completed** with date `2026-05-13`. Move "State management & localStorage persistence" and "UI primitives" to **Completed** as well.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: add routing, page stubs, working app shell"
```

---

## Phase 5 — Transactions

### Task 15: useFilteredTransactions hook + Filters component

**Files:**
- Create: `src/hooks/useFilteredTransactions.js`
- Create: `src/components/transactions/Filters.jsx`

- [ ] **Step 1: Create `src/hooks/useFilteredTransactions.js`**

```js
import { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';

export function useFilteredTransactions({ from, to, categoryIds = [], type = 'all', search = '' } = {}) {
  const { state } = useBudget();
  return useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.transactions.filter(t => {
      if (from && t.date < from) return false;
      if (to && t.date > to) return false;
      if (type !== 'all' && t.type !== type) return false;
      if (categoryIds.length > 0 && !categoryIds.includes(t.categoryId)) return false;
      if (q && !(t.note || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.transactions, from, to, categoryIds, type, search]);
}
```

- [ ] **Step 2: Create `src/components/transactions/Filters.jsx`**

```jsx
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';

export default function Filters() {
  const [params, setParams] = useSearchParams();
  const { state } = useBudget();
  const from = params.get('from') || '';
  const to = params.get('to') || '';
  const type = params.get('type') || 'all';
  const categoryId = params.get('category') || '';
  const search = params.get('q') || '';

  function set(key, value) {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  }
  function clear() {
    setParams(new URLSearchParams(), { replace: true });
  }

  return (
    <div className="glass p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      <Input label="From" type="date" value={from} onChange={e => set('from', e.target.value)} />
      <Input label="To"   type="date" value={to}   onChange={e => set('to', e.target.value)} />
      <Select label="Type" value={type} onChange={e => set('type', e.target.value)} options={[
        { value: 'all', label: 'All' },
        { value: 'income', label: 'Income' },
        { value: 'expense', label: 'Expense' },
      ]} />
      <Select label="Category" value={categoryId} onChange={e => set('category', e.target.value)}
        options={[{ value: '', label: 'All categories' }, ...state.categories.map(c => ({ value: c.id, label: c.name }))]} />
      <label className="block space-y-1">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Search</span>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
          <input
            className="w-full rounded-xl border border-brand-100 bg-white/80 pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:bg-slate-800/60 dark:border-brand-500/20 dark:text-slate-100"
            placeholder="Note contains…"
            value={search}
            onChange={e => set('q', e.target.value)}
          />
        </div>
      </label>
      <div className="sm:col-span-2 lg:col-span-5 flex justify-end">
        <Button variant="ghost" size="sm" onClick={clear}>Clear filters</Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useFilteredTransactions.js src/components/transactions/Filters.jsx
git commit -m "feat: add filtered transactions hook and Filters UI"
```

---

### Task 16: TransactionForm

**Files:**
- Create: `src/components/transactions/TransactionForm.jsx`

- [ ] **Step 1: Create `src/components/transactions/TransactionForm.jsx`**

```jsx
import { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';
import { todayISO } from '../../lib/format';

export default function TransactionForm({ initial, onSubmit, onCancel }) {
  const { state } = useBudget();
  const [type, setType] = useState(initial?.type || 'expense');
  const [amount, setAmount] = useState(initial?.amount ?? '');
  const [categoryId, setCategoryId] = useState(initial?.categoryId || '');
  const [date, setDate] = useState(initial?.date || todayISO());
  const [note, setNote] = useState(initial?.note || '');
  const [errors, setErrors] = useState({});

  const categories = state.categories.filter(c => c.type === type);

  useEffect(() => {
    if (!categories.find(c => c.id === categoryId)) {
      setCategoryId(categories[0]?.id || '');
    }
  }, [type, categories, categoryId]);

  function submit(e) {
    e.preventDefault();
    const errs = {};
    const amt = Number(amount);
    if (!(amt > 0)) errs.amount = 'Amount must be greater than 0';
    if (!categoryId) errs.categoryId = 'Pick a category';
    if (!date) errs.date = 'Pick a date';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({ type, amount: amt, categoryId, date, note: note.trim() });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant={type === 'expense' ? 'primary' : 'secondary'}
          onClick={() => setType('expense')}
        >Expense</Button>
        <Button
          type="button"
          variant={type === 'income' ? 'primary' : 'secondary'}
          onClick={() => setType('income')}
        >Income</Button>
      </div>
      <Input label="Amount (₱)" type="number" step="0.01" min="0" value={amount}
        onChange={e => setAmount(e.target.value)} error={errors.amount} autoFocus />
      <Select label="Category" value={categoryId} onChange={e => setCategoryId(e.target.value)}
        options={categories.map(c => ({ value: c.id, label: c.name }))} />
      {errors.categoryId && <span className="text-xs text-red-500">{errors.categoryId}</span>}
      <Input label="Date" type="date" value={date} onChange={e => setDate(e.target.value)} error={errors.date} />
      <Input label="Note (optional)" value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Lunch with team" />
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/transactions/TransactionForm.jsx
git commit -m "feat: add TransactionForm with validation"
```

---

### Task 17: TransactionRow and TransactionList

**Files:**
- Create: `src/components/transactions/TransactionRow.jsx`
- Create: `src/components/transactions/TransactionList.jsx`

- [ ] **Step 1: Create `src/components/transactions/TransactionRow.jsx`**

```jsx
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatPHP, formatDate } from '../../lib/format';
import { useBudget } from '../../context/BudgetContext';

export default function TransactionRow({ tx, onEdit, onDelete }) {
  const { state } = useBudget();
  const [menuOpen, setMenuOpen] = useState(false);
  const category = state.categories.find(c => c.id === tx.categoryId);
  const Icon = (category && Icons[category.icon]) || Icons.Circle;
  const sign = tx.type === 'income' ? '+' : '-';
  const amountColor = tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.15 }}
      className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50/60 dark:hover:bg-slate-800/60 rounded-xl"
    >
      <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{tx.note || category?.name || 'Untitled'}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{category?.name} · {formatDate(tx.date)}</div>
      </div>
      <div className={`font-semibold ${amountColor}`}>{sign} {formatPHP(tx.amount)}</div>
      <div className="relative">
        <button onClick={() => setMenuOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700">
          <MoreVertical className="w-4 h-4" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]" onMouseLeave={() => setMenuOpen(false)}>
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
              onClick={() => { setMenuOpen(false); onEdit(tx); }}>
              <Pencil className="w-4 h-4" /> Edit
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
              onClick={() => { setMenuOpen(false); onDelete(tx); }}>
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Create `src/components/transactions/TransactionList.jsx`**

```jsx
import { AnimatePresence } from 'framer-motion';
import { Inbox } from 'lucide-react';
import TransactionRow from './TransactionRow';
import EmptyState from '../ui/EmptyState';

export default function TransactionList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return <EmptyState icon={Inbox} title="No transactions" description="Add your first transaction to start tracking." />;
  }
  return (
    <div className="flex flex-col">
      <AnimatePresence initial={false}>
        {items.map(tx => (
          <TransactionRow key={tx.id} tx={tx} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/transactions/
git commit -m "feat: add TransactionRow and TransactionList"
```

---

### Task 18: Transactions page

**Files:**
- Modify: `src/pages/Transactions.jsx`

- [ ] **Step 1: Replace `src/pages/Transactions.jsx`**

```jsx
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Filters from '../components/transactions/Filters';
import TransactionForm from '../components/transactions/TransactionForm';
import TransactionList from '../components/transactions/TransactionList';
import { useFilteredTransactions } from '../hooks/useFilteredTransactions';
import { useBudget } from '../context/BudgetContext';

export default function Transactions() {
  const { dispatch } = useBudget();
  const [params] = useSearchParams();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const items = useFilteredTransactions({
    from: params.get('from') || '',
    to: params.get('to') || '',
    categoryIds: params.get('category') ? [params.get('category')] : [],
    type: params.get('type') || 'all',
    search: params.get('q') || '',
  });

  function add(payload) {
    dispatch({ type: 'TRANSACTION_ADD', payload });
    setAddOpen(false);
  }
  function update(payload) {
    dispatch({ type: 'TRANSACTION_UPDATE', payload: { id: editing.id, patch: payload } });
    setEditing(null);
  }
  function remove() {
    dispatch({ type: 'TRANSACTION_DELETE', payload: { id: confirmDel.id } });
    setConfirmDel(null);
  }

  return (
    <>
      <Topbar onQuickAdd={() => setAddOpen(true)} rightSlot={<h1 className="text-lg font-semibold">Transactions</h1>} />
      <div className="px-4 md:px-6 pb-8 space-y-4">
        <Filters />
        <GlassCard className="!p-2">
          <TransactionList
            items={items}
            onEdit={setEditing}
            onDelete={setConfirmDel}
          />
        </GlassCard>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add transaction">
        <TransactionForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit transaction">
        {editing && <TransactionForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>

      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete transaction?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">This action cannot be undone.</p>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Verify in browser**

Navigate to `/transactions`. Expected:
- Empty state visible
- "+ Add" in topbar opens modal → add an expense of ₱150 for "Food" today with note "Coffee" → row appears with the cup icon and "- ₱150.00"
- Click `⋯` on the row → Edit opens prefilled modal; Delete opens confirm dialog and removes the row
- Use filters (set "Type" to Income) → list becomes empty; clear filters → row returns
- Refresh page → data persists; URL query params persist filters

- [ ] **Step 3: Update FEATURES.md**

Move "Transactions: add / edit / delete with date, category, amount, note" and "Transaction filters (date range, category, type, search) persisted in URL" from **Planned** to **Completed** with date `2026-05-13`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: implement Transactions page with add/edit/delete and filters"
```

---

## Phase 6 — Budgets

### Task 19: BudgetForm

**Files:**
- Create: `src/components/budgets/BudgetForm.jsx`

- [ ] **Step 1: Create `src/components/budgets/BudgetForm.jsx`**

```jsx
import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';

export default function BudgetForm({ initial, onSubmit, onCancel }) {
  const { state } = useBudget();
  const expenseCats = state.categories.filter(c => c.type === 'expense');
  const usedIds = new Set(state.budgets.map(b => b.categoryId));
  const available = initial
    ? expenseCats
    : expenseCats.filter(c => !usedIds.has(c.id));

  const [categoryId, setCategoryId] = useState(initial?.categoryId || available[0]?.id || '');
  const [monthlyLimit, setMonthlyLimit] = useState(initial?.monthlyLimit ?? '');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    const limit = Number(monthlyLimit);
    if (!categoryId) return setError('Pick a category');
    if (!(limit > 0)) return setError('Limit must be greater than 0');
    setError('');
    onSubmit({ categoryId, monthlyLimit: limit });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Select label="Category" value={categoryId} onChange={e => setCategoryId(e.target.value)}
        options={available.map(c => ({ value: c.id, label: c.name }))}
        disabled={!!initial} />
      <Input label="Monthly limit (₱)" type="number" step="0.01" min="0"
        value={monthlyLimit} onChange={e => setMonthlyLimit(e.target.value)} autoFocus />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/budgets/BudgetForm.jsx
git commit -m "feat: add BudgetForm"
```

---

### Task 20: BudgetCard

**Files:**
- Create: `src/components/budgets/BudgetCard.jsx`

- [ ] **Step 1: Create `src/components/budgets/BudgetCard.jsx`**

```jsx
import * as Icons from 'lucide-react';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';
import { formatPHP } from '../../lib/format';

export default function BudgetCard({ budget, category, spent, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const Icon = (category && Icons[category.icon]) || Icons.Circle;
  const pct = budget.monthlyLimit > 0 ? (spent / budget.monthlyLimit) * 100 : 0;
  let tone = 'brand';
  if (pct >= 100) tone = 'red';
  else if (pct >= 80) tone = 'amber';

  return (
    <GlassCard className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{category?.name || 'Category'}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Monthly limit {formatPHP(budget.monthlyLimit)}</div>
        </div>
        <div className="relative">
          <button onClick={() => setMenuOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700">
            <MoreVertical className="w-4 h-4" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]" onMouseLeave={() => setMenuOpen(false)}>
              <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
                onClick={() => { setMenuOpen(false); onEdit(); }}>
                <Pencil className="w-4 h-4" /> Edit
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
                onClick={() => { setMenuOpen(false); onDelete(); }}>
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
      <ProgressBar value={spent} max={budget.monthlyLimit} />
      <div className="flex justify-between text-sm">
        <span className="font-semibold">{formatPHP(spent)} <span className="text-slate-500 dark:text-slate-400 font-normal">spent</span></span>
        <Badge tone={tone}>{Math.round(pct)}%</Badge>
      </div>
    </GlassCard>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/budgets/BudgetCard.jsx
git commit -m "feat: add BudgetCard"
```

---

### Task 21: Budgets page

**Files:**
- Modify: `src/pages/Budgets.jsx`

- [ ] **Step 1: Replace `src/pages/Budgets.jsx`**

```jsx
import { useMemo, useState } from 'react';
import { Wallet, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import MonthSwitcher from '../components/nav/MonthSwitcher';
import BudgetCard from '../components/budgets/BudgetCard';
import BudgetForm from '../components/budgets/BudgetForm';
import { useBudget } from '../context/BudgetContext';
import { monthKey } from '../lib/format';

export default function Budgets() {
  const { state, dispatch } = useBudget();
  const [month, setMonth] = useState(monthKey(new Date().toISOString()));
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const spentByCategory = useMemo(() => {
    const map = {};
    for (const t of state.transactions) {
      if (t.type !== 'expense') continue;
      if (monthKey(t.date) !== month) continue;
      map[t.categoryId] = (map[t.categoryId] || 0) + Number(t.amount);
    }
    return map;
  }, [state.transactions, month]);

  function add(payload)    { dispatch({ type: 'BUDGET_UPSERT', payload }); setAddOpen(false); }
  function update(payload) { dispatch({ type: 'BUDGET_UPSERT', payload }); setEditing(null); }
  function remove()        { dispatch({ type: 'BUDGET_DELETE', payload: { id: confirmDel.id } }); setConfirmDel(null); }

  return (
    <>
      <Topbar rightSlot={
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold">Budgets</h1>
          <MonthSwitcher value={month} onChange={setMonth} />
        </div>
      } />
      <div className="px-4 md:px-6 pb-8">
        {state.budgets.length === 0 ? (
          <EmptyState
            icon={Wallet}
            title="No budgets yet"
            description="Set a monthly limit per category to see progress."
            action={<Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" /> Add budget</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.budgets.map(b => {
              const cat = state.categories.find(c => c.id === b.categoryId);
              return (
                <BudgetCard
                  key={b.id}
                  budget={b}
                  category={cat}
                  spent={spentByCategory[b.categoryId] || 0}
                  onEdit={() => setEditing(b)}
                  onDelete={() => setConfirmDel(b)}
                />
              );
            })}
            <button
              onClick={() => setAddOpen(true)}
              className="glass border-dashed border-2 border-brand-200 dark:border-brand-500/30 flex flex-col items-center justify-center min-h-[160px] text-brand-600 dark:text-brand-300 hover:bg-brand-50/40"
            >
              <Plus className="w-6 h-6" />
              <span className="text-sm font-medium mt-1">Add budget</span>
            </button>
          </div>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add budget">
        <BudgetForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit budget">
        {editing && <BudgetForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete budget?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">The category will no longer be tracked against a limit.</p>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Verify in browser**

Navigate to `/budgets`. Expected:
- Empty state with "Add budget" button → click → modal → set Food = ₱5000 → card appears
- Go to `/transactions`, add an expense of ₱4000 Food today → return to `/budgets` → progress bar fills 80%, badge turns amber
- Add another expense ₱2000 Food → bar maxes out red, badge "120%"
- Month switcher navigates months; spent recalculates per month
- Edit and delete via the `⋯` menu

- [ ] **Step 3: Update FEATURES.md**

Move "Per-category monthly budgets with progress bars" to **Completed** with date `2026-05-13`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: implement Budgets page with per-category progress"
```

---

## Phase 7 — Goals

### Task 22: GoalForm

**Files:**
- Create: `src/components/goals/GoalForm.jsx`

- [ ] **Step 1: Create `src/components/goals/GoalForm.jsx`**

```jsx
import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const ICONS = ['Target', 'PiggyBank', 'Plane', 'Home', 'Car', 'GraduationCap', 'Gift', 'Smartphone'];

export default function GoalForm({ initial, onSubmit, onCancel }) {
  const [name, setName] = useState(initial?.name || '');
  const [target, setTarget] = useState(initial?.target ?? '');
  const [deadline, setDeadline] = useState(initial?.deadline || '');
  const [icon, setIcon] = useState(initial?.icon || 'Target');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Name is required');
    const t = Number(target);
    if (!(t > 0)) return setError('Target must be greater than 0');
    setError('');
    onSubmit({ name: name.trim(), target: t, deadline: deadline || null, icon });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Input label="Goal name" value={name} onChange={e => setName(e.target.value)} autoFocus placeholder="e.g. Japan trip" />
      <Input label="Target amount (₱)" type="number" step="0.01" min="0" value={target} onChange={e => setTarget(e.target.value)} />
      <Input label="Deadline (optional)" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
      <Select label="Icon" value={icon} onChange={e => setIcon(e.target.value)}
        options={ICONS.map(i => ({ value: i, label: i }))} />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/goals/GoalForm.jsx
git commit -m "feat: add GoalForm"
```

---

### Task 23: GoalCard with contribute action

**Files:**
- Create: `src/components/goals/GoalCard.jsx`

- [ ] **Step 1: Create `src/components/goals/GoalCard.jsx`**

```jsx
import * as Icons from 'lucide-react';
import { MoreVertical, Pencil, Trash2, Plus } from 'lucide-react';
import { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import ProgressRing from '../ui/ProgressRing';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import { formatPHP, formatDate, daysBetween, todayISO } from '../../lib/format';

export default function GoalCard({ goal, onContribute, onEdit, onDelete }) {
  const Icon = Icons[goal.icon] || Icons.Target;
  const [menuOpen, setMenuOpen] = useState(false);
  const [contribOpen, setContribOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const pct = goal.target > 0 ? (goal.saved / goal.target) * 100 : 0;
  const daysLeft = goal.deadline ? daysBetween(todayISO(), goal.deadline) : null;

  function submit(e) {
    e.preventDefault();
    const n = Number(amount);
    if (!(n > 0)) return setError('Amount must be greater than 0');
    onContribute(goal.id, n);
    setAmount(''); setError(''); setContribOpen(false);
  }

  return (
    <>
      <GlassCard className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate">{goal.name}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {formatPHP(goal.saved)} of {formatPHP(goal.target)}
              {goal.deadline && ` · ${daysLeft >= 0 ? `${daysLeft} days left` : `${-daysLeft} days overdue`}`}
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setMenuOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700">
              <MoreVertical className="w-4 h-4" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]" onMouseLeave={() => setMenuOpen(false)}>
                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
                  onClick={() => { setMenuOpen(false); onEdit(); }}>
                  <Pencil className="w-4 h-4" /> Edit
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
                  onClick={() => { setMenuOpen(false); onDelete(); }}>
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <ProgressRing value={goal.saved} max={goal.target} size={64} stroke={7} />
          <Button onClick={() => setContribOpen(true)} size="sm"><Plus className="w-4 h-4" /> Contribute</Button>
        </div>
        {goal.deadline && (
          <div className="text-xs text-slate-500 dark:text-slate-400">Target by {formatDate(goal.deadline)}</div>
        )}
      </GlassCard>

      <Modal open={contribOpen} onClose={() => setContribOpen(false)} title={`Contribute to "${goal.name}"`}>
        <form onSubmit={submit} className="space-y-3">
          <Input label="Amount (₱)" type="number" step="0.01" min="0" value={amount}
            onChange={e => setAmount(e.target.value)} error={error} autoFocus />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            This will also create an expense transaction in the "Savings" category.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setContribOpen(false)}>Cancel</Button>
            <Button type="submit">Contribute</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/goals/GoalCard.jsx
git commit -m "feat: add GoalCard with contribute flow"
```

---

### Task 24: Goals page

**Files:**
- Modify: `src/pages/Goals.jsx`

- [ ] **Step 1: Replace `src/pages/Goals.jsx`**

```jsx
import { useState } from 'react';
import { Target, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import GoalCard from '../components/goals/GoalCard';
import GoalForm from '../components/goals/GoalForm';
import { useBudget } from '../context/BudgetContext';

export default function Goals() {
  const { state, dispatch } = useBudget();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  function add(payload)    { dispatch({ type: 'GOAL_ADD', payload }); setAddOpen(false); }
  function update(payload) { dispatch({ type: 'GOAL_UPDATE', payload: { id: editing.id, patch: payload } }); setEditing(null); }
  function remove()        { dispatch({ type: 'GOAL_DELETE', payload: { id: confirmDel.id } }); setConfirmDel(null); }
  function contribute(id, amount) { dispatch({ type: 'GOAL_CONTRIBUTE', payload: { id, amount } }); }

  return (
    <>
      <Topbar
        rightSlot={<h1 className="text-lg font-semibold">Goals</h1>}
        onQuickAdd={() => setAddOpen(true)}
      />
      <div className="px-4 md:px-6 pb-8">
        {state.goals.length === 0 ? (
          <EmptyState
            icon={Target}
            title="No goals yet"
            description="Create a savings goal to start working toward it."
            action={<Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" /> Add goal</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.goals.map(g => (
              <GoalCard
                key={g.id}
                goal={g}
                onContribute={contribute}
                onEdit={() => setEditing(g)}
                onDelete={() => setConfirmDel(g)}
              />
            ))}
          </div>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add goal">
        <GoalForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit goal">
        {editing && <GoalForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete goal?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">Past contributions remain in your transaction history.</p>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Verify in browser**

Navigate to `/goals`. Expected:
- Empty state → "Add goal" → create "Emergency fund" target ₱50,000 deadline 2026-12-31 → card appears with 0% ring
- "Contribute" ₱5,000 → ring shows 10%, "5,000 of 50,000"
- Visit `/transactions` → see new expense ₱5,000 in "Savings" category dated today
- Edit and delete via `⋯`

- [ ] **Step 3: Update FEATURES.md**

Move "Savings goals with target amount, deadline, contribute action" to **Completed** with date `2026-05-13`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: implement Goals page with contribute flow"
```

---

## Phase 8 — Recurring expenses

### Task 25: Recurring helper

**Files:**
- Create: `src/lib/recurring.js`

- [ ] **Step 1: Create `src/lib/recurring.js`**

```js
export function computeNextDue(fromIso, frequency) {
  const d = new Date(fromIso);
  if (frequency === 'weekly') d.setDate(d.getDate() + 7);
  else d.setMonth(d.getMonth() + 1);
  return d.toISOString().slice(0, 10);
}

export function daysUntil(iso) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(iso);
  return Math.round((target - today) / 86_400_000);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/recurring.js
git commit -m "feat: add recurring date helpers"
```

---

### Task 26: RecurringForm

**Files:**
- Create: `src/components/recurring/RecurringForm.jsx`

- [ ] **Step 1: Create `src/components/recurring/RecurringForm.jsx`**

```jsx
import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';
import { todayISO } from '../../lib/format';

export default function RecurringForm({ initial, onSubmit, onCancel }) {
  const { state } = useBudget();
  const expenseCats = state.categories.filter(c => c.type === 'expense');
  const [name, setName] = useState(initial?.name || '');
  const [amount, setAmount] = useState(initial?.amount ?? '');
  const [categoryId, setCategoryId] = useState(initial?.categoryId || expenseCats[0]?.id || '');
  const [frequency, setFrequency] = useState(initial?.frequency || 'monthly');
  const [nextDue, setNextDue] = useState(initial?.nextDue || todayISO());
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Name is required');
    const a = Number(amount);
    if (!(a > 0)) return setError('Amount must be greater than 0');
    if (!categoryId) return setError('Pick a category');
    if (!nextDue) return setError('Pick a next due date');
    setError('');
    onSubmit({ name: name.trim(), amount: a, categoryId, frequency, nextDue });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Input label="Name" value={name} onChange={e => setName(e.target.value)} autoFocus placeholder="e.g. Netflix" />
      <Input label="Amount (₱)" type="number" step="0.01" min="0" value={amount} onChange={e => setAmount(e.target.value)} />
      <Select label="Category" value={categoryId} onChange={e => setCategoryId(e.target.value)}
        options={expenseCats.map(c => ({ value: c.id, label: c.name }))} />
      <Select label="Frequency" value={frequency} onChange={e => setFrequency(e.target.value)} options={[
        { value: 'monthly', label: 'Monthly' },
        { value: 'weekly', label: 'Weekly' },
      ]} />
      <Input label="Next due" type="date" value={nextDue} onChange={e => setNextDue(e.target.value)} />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/recurring/RecurringForm.jsx
git commit -m "feat: add RecurringForm"
```

---

### Task 27: RecurringRow

**Files:**
- Create: `src/components/recurring/RecurringRow.jsx`

- [ ] **Step 1: Create `src/components/recurring/RecurringRow.jsx`**

```jsx
import * as Icons from 'lucide-react';
import { MoreVertical, Pencil, Trash2, Check } from 'lucide-react';
import { useState } from 'react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { formatPHP, formatDate } from '../../lib/format';
import { daysUntil } from '../../lib/recurring';
import { useBudget } from '../../context/BudgetContext';

export default function RecurringRow({ item, onMarkPaid, onEdit, onDelete }) {
  const { state } = useBudget();
  const [menuOpen, setMenuOpen] = useState(false);
  const category = state.categories.find(c => c.id === item.categoryId);
  const Icon = (category && Icons[category.icon]) || Icons.Repeat;
  const days = daysUntil(item.nextDue);

  let tone = 'brand', label = `Due in ${days} days`;
  if (days < 0) { tone = 'red'; label = `Overdue ${-days} days`; }
  else if (days === 0) { tone = 'amber'; label = 'Due today'; }
  else if (days <= 3) { tone = 'amber'; label = `Due in ${days} days`; }

  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50/60 dark:hover:bg-slate-800/60 rounded-xl">
      <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{item.name}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400 flex gap-2 items-center">
          <span>{formatPHP(item.amount)} · {item.frequency}</span>
          <Badge tone={tone}>{label}</Badge>
        </div>
        <div className="text-xs text-slate-400">Next: {formatDate(item.nextDue)}</div>
      </div>
      <Button size="sm" variant="secondary" onClick={() => onMarkPaid(item.id)}>
        <Check className="w-4 h-4" /> Mark paid
      </Button>
      <div className="relative">
        <button onClick={() => setMenuOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700">
          <MoreVertical className="w-4 h-4" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]" onMouseLeave={() => setMenuOpen(false)}>
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
              onClick={() => { setMenuOpen(false); onEdit(item); }}>
              <Pencil className="w-4 h-4" /> Edit
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
              onClick={() => { setMenuOpen(false); onDelete(item); }}>
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/recurring/RecurringRow.jsx
git commit -m "feat: add RecurringRow with mark-paid action"
```

---

### Task 28: Recurring page

**Files:**
- Modify: `src/pages/Recurring.jsx`

- [ ] **Step 1: Replace `src/pages/Recurring.jsx`**

```jsx
import { useState } from 'react';
import { Repeat, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import RecurringRow from '../components/recurring/RecurringRow';
import RecurringForm from '../components/recurring/RecurringForm';
import { useBudget } from '../context/BudgetContext';

export default function Recurring() {
  const { state, dispatch } = useBudget();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const sorted = [...state.recurring].sort((a, b) => a.nextDue.localeCompare(b.nextDue));

  function add(payload)    { dispatch({ type: 'RECURRING_ADD', payload }); setAddOpen(false); }
  function update(payload) { dispatch({ type: 'RECURRING_UPDATE', payload: { id: editing.id, patch: payload } }); setEditing(null); }
  function remove()        { dispatch({ type: 'RECURRING_DELETE', payload: { id: confirmDel.id } }); setConfirmDel(null); }
  function markPaid(id)    { dispatch({ type: 'RECURRING_MARK_PAID', payload: { id } }); }

  return (
    <>
      <Topbar
        rightSlot={<h1 className="text-lg font-semibold">Recurring</h1>}
        onQuickAdd={() => setAddOpen(true)}
      />
      <div className="px-4 md:px-6 pb-8">
        {sorted.length === 0 ? (
          <EmptyState
            icon={Repeat}
            title="No recurring expenses"
            description="Add subscriptions or bills you pay on a schedule."
            action={<Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" /> Add recurring</Button>}
          />
        ) : (
          <GlassCard className="!p-2">
            <div className="flex flex-col">
              {sorted.map(item => (
                <RecurringRow
                  key={item.id}
                  item={item}
                  onMarkPaid={markPaid}
                  onEdit={setEditing}
                  onDelete={setConfirmDel}
                />
              ))}
            </div>
          </GlassCard>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add recurring expense">
        <RecurringForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit recurring expense">
        {editing && <RecurringForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete recurring expense?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">Past payments remain in your transaction history.</p>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Verify in browser**

Navigate to `/recurring`. Expected:
- Empty state → add "Netflix" ₱549/month next due today → row appears with amber "Due today" badge
- Click "Mark paid" → badge changes to blue "Due in 30 days", `Next:` advances one month
- Visit `/transactions` → new ₱549 expense with note "Netflix" in Entertainment category appears
- Edit and delete via `⋯`

- [ ] **Step 3: Update FEATURES.md**

Move "Recurring expenses with mark-paid flow" to **Completed** with date `2026-05-13`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: implement Recurring page with mark-paid flow"
```

---

## Phase 9 — Dashboard and charts

### Task 29: useMonthlySummary

**Files:**
- Create: `src/hooks/useMonthlySummary.js`

- [ ] **Step 1: Create `src/hooks/useMonthlySummary.js`**

```js
import { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { monthKey } from '../lib/format';

export function useMonthlySummary(monthIso) {
  const { state } = useBudget();
  const month = monthIso || monthKey(new Date().toISOString());

  return useMemo(() => {
    let income = 0, expense = 0;
    const balanceAll = state.transactions.reduce((acc, t) =>
      acc + (t.type === 'income' ? Number(t.amount) : -Number(t.amount)), 0);

    const expenseByCategory = {};
    for (const t of state.transactions) {
      if (monthKey(t.date) !== month) continue;
      if (t.type === 'income') income += Number(t.amount);
      else {
        expense += Number(t.amount);
        expenseByCategory[t.categoryId] = (expenseByCategory[t.categoryId] || 0) + Number(t.amount);
      }
    }
    const savings = income - expense;
    const savingsRate = income > 0 ? (savings / income) * 100 : 0;
    return { month, income, expense, savings, savingsRate, balance: balanceAll, expenseByCategory };
  }, [state.transactions, month]);
}

export function useLastSixMonths() {
  const { state } = useBudget();
  return useMemo(() => {
    const buckets = [];
    const today = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const key = d.toISOString().slice(0, 7);
      buckets.push({ month: key, label: d.toLocaleDateString('en-PH', { month: 'short' }), income: 0, expense: 0 });
    }
    const index = Object.fromEntries(buckets.map((b, i) => [b.month, i]));
    for (const t of state.transactions) {
      const m = t.date.slice(0, 7);
      if (m in index) {
        const b = buckets[index[m]];
        if (t.type === 'income') b.income += Number(t.amount);
        else b.expense += Number(t.amount);
      }
    }
    return buckets;
  }, [state.transactions]);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useMonthlySummary.js
git commit -m "feat: add monthly summary hooks"
```

---

### Task 30: SpendingDonut chart

**Files:**
- Create: `src/components/charts/SpendingDonut.jsx`

- [ ] **Step 1: Create `src/components/charts/SpendingDonut.jsx`**

```jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatPHP } from '../../lib/format';

const PALETTE = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#1D4ED8', '#1E40AF', '#BFDBFE', '#475569'];

export default function SpendingDonut({ data }) {
  if (!data || data.length === 0) {
    return <div className="text-sm text-slate-500 dark:text-slate-400 text-center py-12">No expenses this month yet</div>;
  }
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="relative h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="85%" paddingAngle={2}>
            {data.map((entry, i) => <Cell key={entry.name} fill={PALETTE[i % PALETTE.length]} />)}
          </Pie>
          <Tooltip
            formatter={(v) => formatPHP(v)}
            contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #DBEAFE', borderRadius: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-xs text-slate-500 dark:text-slate-400">Total</div>
        <div className="text-xl font-bold">{formatPHP(total)}</div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/charts/SpendingDonut.jsx
git commit -m "feat: add SpendingDonut chart"
```

---

### Task 31: IncomeExpenseBar chart

**Files:**
- Create: `src/components/charts/IncomeExpenseBar.jsx`

- [ ] **Step 1: Create `src/components/charts/IncomeExpenseBar.jsx`**

```jsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatPHPShort, formatPHP } from '../../lib/format';

export default function IncomeExpenseBar({ data }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
          <XAxis dataKey="label" stroke="#64748b" tick={{ fontSize: 12 }} />
          <YAxis stroke="#64748b" tick={{ fontSize: 12 }} tickFormatter={formatPHPShort} />
          <Tooltip
            formatter={(v) => formatPHP(v)}
            contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #DBEAFE', borderRadius: 12 }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="income"  name="Income"  fill="#60A5FA" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill="#2563EB" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/charts/IncomeExpenseBar.jsx
git commit -m "feat: add IncomeExpenseBar chart"
```

---

### Task 32: Dashboard page

**Files:**
- Modify: `src/pages/Dashboard.jsx`

- [ ] **Step 1: Replace `src/pages/Dashboard.jsx`**

```jsx
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, ArrowDownLeft, ArrowUpRight, PiggyBank, ArrowRight } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ProgressBar from '../components/ui/ProgressBar';
import ProgressRing from '../components/ui/ProgressRing';
import MonthSwitcher from '../components/nav/MonthSwitcher';
import SpendingDonut from '../components/charts/SpendingDonut';
import IncomeExpenseBar from '../components/charts/IncomeExpenseBar';
import TransactionForm from '../components/transactions/TransactionForm';
import { useBudget } from '../context/BudgetContext';
import { useMonthlySummary, useLastSixMonths } from '../hooks/useMonthlySummary';
import { formatPHP, monthKey } from '../lib/format';

export default function Dashboard() {
  const { state, dispatch } = useBudget();
  const [month, setMonth] = useState(monthKey(new Date().toISOString()));
  const [addOpen, setAddOpen] = useState(false);
  const summary = useMonthlySummary(month);
  const sixMonths = useLastSixMonths();

  const donutData = useMemo(() => {
    return Object.entries(summary.expenseByCategory)
      .map(([catId, value]) => {
        const cat = state.categories.find(c => c.id === catId);
        return { name: cat?.name || 'Unknown', value };
      })
      .sort((a, b) => b.value - a.value);
  }, [summary.expenseByCategory, state.categories]);

  const recent = state.transactions.slice(0, 5);
  const topBudgets = useMemo(() => {
    return state.budgets
      .map(b => ({
        ...b,
        spent: summary.expenseByCategory[b.categoryId] || 0,
        category: state.categories.find(c => c.id === b.categoryId),
      }))
      .sort((a, b) => (b.spent / b.monthlyLimit) - (a.spent / a.monthlyLimit))
      .slice(0, 3);
  }, [state.budgets, state.categories, summary.expenseByCategory]);

  function addTx(payload) {
    dispatch({ type: 'TRANSACTION_ADD', payload });
    setAddOpen(false);
  }

  return (
    <>
      <Topbar
        onQuickAdd={() => setAddOpen(true)}
        rightSlot={
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <MonthSwitcher value={month} onChange={setMonth} />
          </div>
        }
      />
      <div className="px-4 md:px-6 pb-8 space-y-4">
        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Kpi icon={Wallet}        tone="brand"   label="Balance"      value={formatPHP(summary.balance)} />
          <Kpi icon={ArrowDownLeft} tone="emerald" label="Income"       value={formatPHP(summary.income)} />
          <Kpi icon={ArrowUpRight}  tone="rose"    label="Expenses"     value={formatPHP(summary.expense)} />
          <Kpi icon={PiggyBank}     tone="brand"   label="Savings rate" value={`${Math.round(summary.savingsRate)}%`} />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Spending by category</h3>
            </div>
            <SpendingDonut data={donutData} />
          </GlassCard>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Last 6 months</h3>
            </div>
            <IncomeExpenseBar data={sixMonths} />
          </GlassCard>
        </div>

        {/* Recent + budgets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Recent transactions</h3>
              <Link to="/transactions" className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {recent.length === 0
              ? <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">No transactions yet</p>
              : <ul className="divide-y divide-brand-100 dark:divide-slate-700/60">
                  {recent.map(t => {
                    const cat = state.categories.find(c => c.id === t.categoryId);
                    const sign = t.type === 'income' ? '+' : '-';
                    return (
                      <li key={t.id} className="flex items-center justify-between py-2">
                        <span className="text-sm truncate">{t.note || cat?.name}</span>
                        <span className={`text-sm font-medium ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                          {sign} {formatPHP(t.amount)}
                        </span>
                      </li>
                    );
                  })}
                </ul>}
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Budget progress</h3>
              <Link to="/budgets" className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {topBudgets.length === 0
              ? <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">No budgets set</p>
              : <div className="space-y-3">
                  {topBudgets.map(b => (
                    <div key={b.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>{b.category?.name}</span>
                        <span className="text-slate-500 dark:text-slate-400">{formatPHP(b.spent)} / {formatPHP(b.monthlyLimit)}</span>
                      </div>
                      <ProgressBar value={b.spent} max={b.monthlyLimit} />
                    </div>
                  ))}
                </div>}
          </GlassCard>
        </div>

        {/* Goals strip */}
        {state.goals.length > 0 && (
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Goals</h3>
              <Link to="/goals" className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-1">
              {state.goals.map(g => (
                <div key={g.id} className="shrink-0 w-40 flex flex-col items-center gap-2">
                  <ProgressRing value={g.saved} max={g.target} size={72} stroke={8} />
                  <div className="text-center">
                    <div className="text-sm font-medium truncate w-40">{g.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{formatPHP(g.saved)} / {formatPHP(g.target)}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add transaction">
        <TransactionForm onSubmit={addTx} onCancel={() => setAddOpen(false)} />
      </Modal>
    </>
  );
}

const TONES = {
  brand:   'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
  rose:    'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
};

function Kpi({ icon: Icon, tone, label, value }) {
  return (
    <GlassCard className="!p-4 flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${TONES[tone]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
        <div className="text-lg font-bold truncate">{value}</div>
      </div>
    </GlassCard>
  );
}
```

- [ ] **Step 2: Verify in browser**

Navigate to `/`. Expected:
- Four KPI cards (Balance, Income, Expenses, Savings rate) with icons
- Donut chart shows category breakdown of current-month expenses; center shows total
- Bar chart shows income vs expense for last 6 months
- Recent transactions list (max 5) with "View all" link
- Budget progress preview (top 3 by usage) with "View all" link
- Goals strip with progress rings (only if any goals exist)
- Month switcher in the topbar updates all month-scoped figures
- On mobile (< 768px) all rows collapse to single column

- [ ] **Step 3: Update FEATURES.md**

Move "Dashboard KPIs and charts (donut, bars, trend)" to **Completed** with date `2026-05-13`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: implement Dashboard with KPIs, charts, recent activity"
```

---

## Phase 10 — Settings, export/import

### Task 33: Settings page

**Files:**
- Modify: `src/pages/Settings.jsx`

- [ ] **Step 1: Replace `src/pages/Settings.jsx`**

```jsx
import { useRef, useState } from 'react';
import { Sun, Moon, Download, Upload, Trash2 } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Toggle from '../components/ui/Toggle';
import Modal from '../components/ui/Modal';
import { useBudget } from '../context/BudgetContext';
import { useTheme } from '../hooks/useTheme';
import { seedState } from '../lib/seed';

export default function Settings() {
  const { state, dispatch } = useBudget();
  const { theme, toggleTheme } = useTheme();
  const fileRef = useRef(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [importError, setImportError] = useState('');

  function exportJson() {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `budget-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.transactions)) {
          throw new Error('Invalid backup file');
        }
        dispatch({ type: 'STATE_REPLACE', payload: parsed });
        setImportError('');
      } catch (err) {
        setImportError(err.message || 'Could not import file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function resetAll() {
    dispatch({ type: 'STATE_REPLACE', payload: seedState() });
    setResetOpen(false);
  }

  return (
    <>
      <Topbar rightSlot={<h1 className="text-lg font-semibold">Settings</h1>} />
      <div className="px-4 md:px-6 pb-8 space-y-4 max-w-2xl">
        <GlassCard>
          <h3 className="font-semibold mb-3">Appearance</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <div>
                <div className="text-sm font-medium">Dark mode</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Switch between light and dark theme.</div>
              </div>
            </div>
            <Toggle checked={theme === 'dark'} onChange={toggleTheme} label="Toggle dark mode" />
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3">Data</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-sm font-medium">Export</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Download a JSON backup of all your data.</div>
              </div>
              <Button variant="secondary" onClick={exportJson}><Download className="w-4 h-4" /> Export JSON</Button>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-sm font-medium">Import</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Replace current data with a previous backup.</div>
                {importError && <div className="text-xs text-red-500 mt-1">{importError}</div>}
              </div>
              <>
                <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={onFile} />
                <Button variant="secondary" onClick={() => fileRef.current?.click()}>
                  <Upload className="w-4 h-4" /> Import JSON
                </Button>
              </>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-sm font-medium text-red-600">Reset all data</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Permanently delete transactions, budgets, goals, recurring.</div>
              </div>
              <Button variant="danger" onClick={() => setResetOpen(true)}><Trash2 className="w-4 h-4" /> Reset</Button>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-2">Summary</h3>
          <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Transactions: {state.transactions.length}</li>
            <li>Categories: {state.categories.length}</li>
            <li>Budgets: {state.budgets.length}</li>
            <li>Goals: {state.goals.length}</li>
            <li>Recurring: {state.recurring.length}</li>
          </ul>
        </GlassCard>
      </div>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset all data?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setResetOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={resetAll}>Reset</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This deletes all transactions, budgets, goals, and recurring items, and reseeds default categories.
          This cannot be undone.
        </p>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Verify in browser**

Navigate to `/settings`. Expected:
- Appearance card: toggle flips theme; persists across refresh
- Export downloads a `budget-tracker-backup-YYYY-MM-DD.json` file
- Open the downloaded file → confirm it contains your current state
- Reset prompts confirmation → on confirm, all transactions/budgets/goals/recurring clear and categories reseed
- Re-import the saved backup → data restored

- [ ] **Step 3: Update FEATURES.md**

Move "Settings: JSON export / import / reset" to **Completed** with date `2026-05-13`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: implement Settings with theme, export, import, reset"
```

---

## Phase 11 — Final polish

### Task 34: Mobile pass + final FEATURES.md

**Files:**
- Modify: `FEATURES.md`
- Possibly: minor mobile tweaks in any page

- [ ] **Step 1: Manual mobile audit**

In Chrome DevTools, toggle device emulation to iPhone SE (375 × 667). Visit each route:

- `/` — KPI cards in 2 columns, charts and lower row stack to one column, goals strip scrolls horizontally
- `/transactions` — Filters wrap, list rows readable, bottom tab bar visible, "+ Add" reachable in topbar
- `/budgets` — cards stack one column
- `/goals` — cards stack one column
- `/recurring` — list rows wrap cleanly; "Mark paid" reachable
- `/settings` — controls stack vertically

If any element overflows or text is illegible at 375px, adjust class names (e.g., add `flex-wrap`, switch `flex` to `flex-col sm:flex-row`). Re-test after each fix.

- [ ] **Step 2: Final `FEATURES.md`**

Replace `FEATURES.md` with the final state:

```markdown
# Features

Living progress tracker for the Budget Tracker app.

## Planned

_(none)_

## In Progress

_(none)_

## Completed

- [x] Project scaffolding (Vite + React + Tailwind) — 2026-05-13
- [x] State management & localStorage persistence — 2026-05-13
- [x] UI primitives (GlassCard, Button, Input, Select, Modal, Toggle, ProgressBar, ProgressRing, Badge, EmptyState) — 2026-05-13
- [x] App shell with sidebar / bottom tabs + topbar + routing — 2026-05-13
- [x] Dark / light mode toggle — 2026-05-13
- [x] Transactions: add / edit / delete with date, category, amount, note — 2026-05-13
- [x] Transaction filters (date range, category, type, search) persisted in URL — 2026-05-13
- [x] Per-category monthly budgets with progress bars — 2026-05-13
- [x] Savings goals with target amount, deadline, contribute action — 2026-05-13
- [x] Recurring expenses with mark-paid flow — 2026-05-13
- [x] Dashboard KPIs and charts (donut, bars, trend) — 2026-05-13
- [x] Settings: JSON export / import / reset — 2026-05-13
- [x] Mobile-responsive layout — 2026-05-13
```

- [ ] **Step 3: Final commit**

```bash
git add .
git commit -m "polish: mobile pass and finalize FEATURES.md"
```

- [ ] **Step 4: End-to-end smoke test**

Run a final pass on desktop:
1. Reset all data from Settings
2. Add an income transaction ₱30,000 today (Salary)
3. Add three expense transactions: ₱500 Food, ₱1,500 Bills, ₱2,000 Shopping
4. Create a budget Food = ₱5,000 → confirm progress shows 10%
5. Create a goal "Emergency fund" target ₱50,000 deadline 2026-12-31 → contribute ₱2,000 → confirm ring shows 4% and a Savings transaction was created
6. Create a recurring "Internet" ₱1,500/month due today → mark paid → confirm transaction added and `nextDue` advances
7. Apply filters on /transactions (type=expense, search="bills") → only Bills row shows
8. Toggle dark mode → verify all pages look correct
9. Export JSON, reset, import the JSON → verify state restores exactly

If everything passes, the app is complete.

---

## Notes

- All tasks assume the Vite dev server is running. Keep it open in a terminal during implementation.
- Each task ends with a commit so the history is clean and each step is reviewable.
- If any task fails verification, fix in place before committing — don't move forward with broken state.
