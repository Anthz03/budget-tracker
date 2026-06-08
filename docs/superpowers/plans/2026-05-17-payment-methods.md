# Payment Methods / Cards Management Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Cards & Accounts management with computed balances, transfer transactions, and per-account spending tracking — all frontend-only with localStorage.

**Architecture:** Extend the existing global reducer with 6 new action types and a `useAccounts` hook that computes balances on the fly from transaction history. A new `/cards` route and five new components in `src/components/cards/` handle all UI. Existing pages (Dashboard, Transactions) receive minimal surgical changes.

**Tech Stack:** React 18, Vite, Tailwind CSS, Lucide React, React Router v6, localStorage (existing `budgetTracker:v1` key)

---

## File Map

### New files
| File | Responsibility |
|---|---|
| `src/hooks/useAccounts.js` | Account CRUD dispatch + computed balanceFor / totalBalance / monthlyExpenseFor / highestSpender |
| `src/components/cards/CardItem.jsx` | Fintech-style visual card tile (gradient, masked number, balance) |
| `src/components/cards/CardForm.jsx` | Modal form: add/edit account with color/icon picker grid |
| `src/components/cards/PaymentSelector.jsx` | "Paid using" optional dropdown in TransactionForm |
| `src/components/cards/TransferModal.jsx` | Transfer-between-accounts modal with balance validation |
| `src/components/cards/AccountSummary.jsx` | Dashboard widget: total balance, per-account list, top spender badge |
| `src/pages/Cards.jsx` | /cards page: card strip + account list with edit/delete |

### Modified files
| File | Change |
|---|---|
| `src/context/reducer.js` | Add 6 action constants + cases |
| `src/lib/storage.js` | `migrate()` adds `accounts` default |
| `src/App.jsx` | Add `/cards` route |
| `src/components/nav/Sidebar.jsx` | Add Cards nav entry |
| `src/components/nav/BottomTabs.jsx` | Add Cards tab (replaces Recurring to fit 5 tabs) |
| `src/components/transactions/TransactionForm.jsx` | Transfer button + PaymentSelector |
| `src/components/transactions/TransactionRow.jsx` | Handle transfer type display |
| `src/components/transactions/Filters.jsx` | Add transfer to type dropdown |
| `src/pages/Dashboard.jsx` | Add AccountSummary + TransferModal |
| `src/pages/Transactions.jsx` | Add TransferModal |
| `FEATURES.md` | Update sections |

---

## Task 1: Extend reducer and storage for accounts

**Files:**
- Modify: `src/context/reducer.js`
- Modify: `src/lib/storage.js`

- [ ] **Step 1: Add 6 action type constants**

In `src/context/reducer.js`, inside the `initialActions` object (after `STATE_REPLACE: 'STATE_REPLACE',`), add:

```js
  ACCOUNT_ADD: 'ACCOUNT_ADD',
  ACCOUNT_UPDATE: 'ACCOUNT_UPDATE',
  ACCOUNT_DELETE: 'ACCOUNT_DELETE',
  TRANSFER_ADD: 'TRANSFER_ADD',
  TRANSFER_UPDATE: 'TRANSFER_UPDATE',
  TRANSFER_DELETE: 'TRANSFER_DELETE',
```

- [ ] **Step 2: Add 6 reducer cases**

In `src/context/reducer.js`, inside `reducer()`, before `case 'SETTINGS_UPDATE':`, add:

```js
    case 'ACCOUNT_ADD':
      return { ...state, accounts: [...(state.accounts || []), { ...action.payload, id: action.payload.id || uid() }] };

    case 'ACCOUNT_UPDATE':
      return {
        ...state,
        accounts: (state.accounts || []).map(a =>
          a.id === action.payload.id ? { ...a, ...action.payload.patch } : a
        ),
      };

    case 'ACCOUNT_DELETE':
      return { ...state, accounts: (state.accounts || []).filter(a => a.id !== action.payload.id) };

    case 'TRANSFER_ADD':
      return { ...state, transactions: [{ ...action.payload, id: action.payload.id || uid() }, ...state.transactions] };

    case 'TRANSFER_UPDATE':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload.patch } : t
        ),
      };

    case 'TRANSFER_DELETE':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload.id) };
```

- [ ] **Step 3: Update migrate() in storage.js**

In `src/lib/storage.js`, inside `migrate()`, after `state.settings = state.settings || { theme: 'light' };`, add:

```js
  state.accounts = state.accounts || [];
```

- [ ] **Step 4: Commit**

```bash
git add src/context/reducer.js src/lib/storage.js
git commit -m "feat: add account and transfer action types to reducer"
```

---

## Task 2: Create useAccounts hook

**Files:**
- Create: `src/hooks/useAccounts.js`

- [ ] **Step 1: Create the hook**

Create `src/hooks/useAccounts.js` with the full content below:

```js
import { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { uid } from '../lib/id';
import { todayISO, monthKey } from '../lib/format';

export function useAccounts() {
  const { state, dispatch } = useBudget();
  const accounts = state.accounts || [];
  const { transactions } = state;

  const balanceFor = useMemo(() => {
    const map = {};
    accounts.forEach(a => {
      let bal = a.initialBalance || 0;
      transactions.forEach(t => {
        if (t.type === 'income'   && t.accountId === a.id)      bal += t.amount;
        if (t.type === 'expense'  && t.accountId === a.id)      bal -= t.amount;
        if (t.type === 'transfer' && t.fromAccountId === a.id)  bal -= t.amount;
        if (t.type === 'transfer' && t.toAccountId === a.id)    bal += t.amount;
      });
      map[a.id] = bal;
    });
    return id => map[id] ?? 0;
  }, [accounts, transactions]);

  const totalBalance = useMemo(
    () => accounts.reduce((sum, a) => sum + balanceFor(a.id), 0),
    [accounts, balanceFor]
  );

  const monthlyExpenseFor = useMemo(() => {
    const mk = monthKey(new Date().toISOString());
    const map = {};
    transactions.forEach(t => {
      if (t.type === 'expense' && t.accountId && t.date?.startsWith(mk)) {
        map[t.accountId] = (map[t.accountId] || 0) + t.amount;
      }
    });
    return id => map[id] || 0;
  }, [transactions]);

  const highestSpender = useMemo(() => {
    if (!accounts.length) return null;
    const mk = monthKey(new Date().toISOString());
    const spendMap = {};
    transactions.forEach(t => {
      if (t.type === 'expense' && t.accountId && t.date?.startsWith(mk)) {
        spendMap[t.accountId] = (spendMap[t.accountId] || 0) + t.amount;
      }
    });
    let top = null;
    let topAmt = 0;
    accounts.forEach(a => {
      const amt = spendMap[a.id] || 0;
      if (amt > topAmt) { top = a; topAmt = amt; }
    });
    return top;
  }, [accounts, transactions]);

  function addAccount(fields) {
    const lastFour = String(Math.floor(1000 + Math.random() * 9000));
    dispatch({
      type: 'ACCOUNT_ADD',
      payload: { ...fields, lastFour, createdAt: todayISO(), id: uid() },
    });
  }

  function updateAccount(id, patch) {
    dispatch({ type: 'ACCOUNT_UPDATE', payload: { id, patch } });
  }

  function deleteAccount(id) {
    dispatch({ type: 'ACCOUNT_DELETE', payload: { id } });
  }

  function addTransfer(fields) {
    dispatch({ type: 'TRANSFER_ADD', payload: { ...fields, type: 'transfer', id: uid() } });
  }

  function updateTransfer(id, patch) {
    dispatch({ type: 'TRANSFER_UPDATE', payload: { id, patch } });
  }

  function deleteTransfer(id) {
    dispatch({ type: 'TRANSFER_DELETE', payload: { id } });
  }

  return {
    accounts,
    addAccount,
    updateAccount,
    deleteAccount,
    addTransfer,
    updateTransfer,
    deleteTransfer,
    balanceFor,
    totalBalance,
    monthlyExpenseFor,
    highestSpender,
  };
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useAccounts.js
git commit -m "feat: add useAccounts hook with computed balances"
```

---

## Task 3: Create CardItem component

**Files:**
- Create: `src/components/cards/CardItem.jsx`

- [ ] **Step 1: Create the component**

Create `src/components/cards/CardItem.jsx`:

```jsx
import { CreditCard, Wallet, Banknote, Building2, Smartphone } from 'lucide-react';

const ICONS = { CreditCard, Wallet, Banknote, Building2, Smartphone };

const GRADIENTS = {
  'brand-300':   'from-brand-300 to-brand-400',
  'brand-400':   'from-brand-400 to-brand-500',
  'brand-500':   'from-brand-500 to-brand-600',
  'brand-600':   'from-brand-600 to-brand-700',
  'brand-700':   'from-brand-700 to-brand-800',
  'emerald-500': 'from-emerald-400 to-emerald-600',
  'rose-500':    'from-rose-400 to-rose-600',
  'amber-500':   'from-amber-400 to-amber-600',
};

const TYPE_LABELS = {
  debit: 'Debit', credit: 'Credit', cash: 'Cash', bank: 'Bank', ewallet: 'E-Wallet',
};

export default function CardItem({ account, balance }) {
  const Icon = ICONS[account.icon] || CreditCard;
  const gradient = GRADIENTS[account.color] || 'from-brand-500 to-brand-600';
  const displayBalance = Number(balance || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className={`relative rounded-2xl p-5 bg-gradient-to-br ${gradient} text-white shadow-lg min-w-[220px] w-[220px] shrink-0 select-none`}>
      <div className="flex justify-between items-start mb-6">
        <Icon className="w-7 h-7 opacity-90" />
        <span className="text-xs font-semibold uppercase tracking-widest opacity-75">
          {TYPE_LABELS[account.type] || account.type}
        </span>
      </div>
      <div className="mb-5">
        <div className="text-xs opacity-60 mb-0.5">Balance</div>
        <div className="text-2xl font-bold tracking-tight">₱{displayBalance}</div>
      </div>
      <div className="flex justify-between items-end">
        <div className="min-w-0">
          <div className="text-xs opacity-60">Account</div>
          <div className="text-sm font-semibold truncate max-w-[120px]">{account.name}</div>
        </div>
        <div className="text-sm font-mono opacity-70 tracking-widest">•••• {account.lastFour}</div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/cards/CardItem.jsx
git commit -m "feat: add CardItem visual component"
```

---

## Task 4: Create CardForm component

**Files:**
- Create: `src/components/cards/CardForm.jsx`

- [ ] **Step 1: Create the component**

Create `src/components/cards/CardForm.jsx`:

```jsx
import { useState } from 'react';
import { CreditCard, Wallet, Banknote, Building2, Smartphone } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const CARD_TYPES = [
  { value: 'debit',   label: 'Debit Card' },
  { value: 'credit',  label: 'Credit Card' },
  { value: 'cash',    label: 'Cash Wallet' },
  { value: 'bank',    label: 'Bank Account' },
  { value: 'ewallet', label: 'E-Wallet (GCash, Maya, PayPal…)' },
];

const COLORS = [
  { key: 'brand-300',   bg: 'bg-brand-300' },
  { key: 'brand-400',   bg: 'bg-brand-400' },
  { key: 'brand-500',   bg: 'bg-brand-500' },
  { key: 'brand-600',   bg: 'bg-brand-600' },
  { key: 'brand-700',   bg: 'bg-brand-700' },
  { key: 'emerald-500', bg: 'bg-emerald-500' },
  { key: 'rose-500',    bg: 'bg-rose-500' },
  { key: 'amber-500',   bg: 'bg-amber-500' },
];

const ICON_OPTIONS = [
  { key: 'CreditCard', Icon: CreditCard },
  { key: 'Wallet',     Icon: Wallet },
  { key: 'Banknote',   Icon: Banknote },
  { key: 'Building2',  Icon: Building2 },
  { key: 'Smartphone', Icon: Smartphone },
];

export default function CardForm({ initial, onSubmit, onCancel }) {
  const [name,           setName]           = useState(initial?.name           || '');
  const [type,           setType]           = useState(initial?.type           || 'debit');
  const [bankName,       setBankName]       = useState(initial?.bankName       || '');
  const [color,          setColor]          = useState(initial?.color          || 'brand-500');
  const [icon,           setIcon]           = useState(initial?.icon           || 'CreditCard');
  const [spendingLimit,  setSpendingLimit]  = useState(initial?.spendingLimit  ?? '');
  const [initialBalance, setInitialBalance] = useState(initial?.initialBalance ?? 0);
  const [notes,          setNotes]          = useState(initial?.notes          || '');
  const [errors,         setErrors]         = useState({});

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!name.trim())            errs.name           = 'Name is required';
    if (name.trim().length > 40) errs.name           = 'Max 40 characters';
    const bal = Number(initialBalance);
    if (isNaN(bal) || bal < 0)   errs.initialBalance = 'Must be 0 or more';
    if (spendingLimit !== '' && (isNaN(Number(spendingLimit)) || Number(spendingLimit) <= 0)) {
      errs.spendingLimit = 'Must be greater than 0';
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    onSubmit({
      name:           name.trim(),
      type,
      bankName:       bankName.trim() || undefined,
      color,
      icon,
      spendingLimit:  spendingLimit !== '' ? Number(spendingLimit) : undefined,
      initialBalance: bal,
      notes:          notes.trim() || undefined,
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Input
        label="Account Name"
        value={name}
        onChange={e => setName(e.target.value)}
        error={errors.name}
        autoFocus
        placeholder="e.g. BPI Debit, GCash"
      />

      <Select
        label="Type"
        value={type}
        onChange={e => setType(e.target.value)}
        options={CARD_TYPES}
      />

      <Input
        label="Bank / Provider (optional)"
        value={bankName}
        onChange={e => setBankName(e.target.value)}
        placeholder="e.g. BPI, UnionBank, GCash"
      />

      <Input
        label="Initial Balance (₱)"
        type="number"
        min="0"
        step="0.01"
        value={initialBalance}
        onChange={e => setInitialBalance(e.target.value)}
        error={errors.initialBalance}
      />

      <Input
        label="Monthly Spending Limit (₱, optional)"
        type="number"
        min="0"
        step="0.01"
        value={spendingLimit}
        onChange={e => setSpendingLimit(e.target.value)}
        error={errors.spendingLimit}
        placeholder="Leave blank for no limit"
      />

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Color</span>
        <div className="flex gap-2 flex-wrap">
          {COLORS.map(({ key, bg }) => (
            <button
              key={key}
              type="button"
              onClick={() => setColor(key)}
              className={`w-7 h-7 rounded-full ${bg} transition-transform ${
                color === key ? 'ring-2 ring-offset-2 ring-brand-600 scale-110' : 'hover:scale-105'
              }`}
            />
          ))}
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Icon</span>
        <div className="flex gap-2">
          {ICON_OPTIONS.map(({ key, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setIcon(key)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                icon === key
                  ? 'border-brand-600 bg-brand-50 dark:bg-brand-500/20 text-brand-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-brand-300'
              }`}
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Notes (optional)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder="Any notes about this account"
      />

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        )}
        <Button type="submit">{initial ? 'Save Changes' : 'Add Account'}</Button>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/cards/CardForm.jsx
git commit -m "feat: add CardForm with color and icon picker"
```

---

## Task 5: Create PaymentSelector component

**Files:**
- Create: `src/components/cards/PaymentSelector.jsx`

- [ ] **Step 1: Create the component**

Create `src/components/cards/PaymentSelector.jsx`:

```jsx
import Select from '../ui/Select';
import { useAccounts } from '../../hooks/useAccounts';

export default function PaymentSelector({ value, onChange }) {
  const { accounts } = useAccounts();
  if (!accounts.length) return null;

  const options = [
    { value: '', label: 'None (untracked)' },
    ...accounts.map(a => ({
      value: a.id,
      label: a.bankName ? `${a.name} · ${a.bankName}` : a.name,
    })),
  ];

  return (
    <Select
      label="Paid using (optional)"
      value={value}
      onChange={onChange}
      options={options}
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/cards/PaymentSelector.jsx
git commit -m "feat: add PaymentSelector dropdown component"
```

---

## Task 6: Create TransferModal component

**Files:**
- Create: `src/components/cards/TransferModal.jsx`

- [ ] **Step 1: Create the component**

Create `src/components/cards/TransferModal.jsx`:

```jsx
import { useState } from 'react';
import Modal from '../ui/Modal';
import Select from '../ui/Select';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAccounts } from '../../hooks/useAccounts';
import { formatPHP, todayISO } from '../../lib/format';

export default function TransferModal({ open, onClose }) {
  const { accounts, addTransfer, balanceFor } = useAccounts();

  const [fromId, setFromId] = useState('');
  const [toId,   setToId]   = useState('');
  const [amount, setAmount] = useState('');
  const [date,   setDate]   = useState(todayISO());
  const [note,   setNote]   = useState('');
  const [errors, setErrors] = useState({});

  const fromOptions = [
    { value: '', label: 'Select source account' },
    ...accounts.map(a => ({ value: a.id, label: a.name })),
  ];

  const toOptions = [
    { value: '', label: 'Select destination account' },
    ...accounts.filter(a => a.id !== fromId).map(a => ({ value: a.id, label: a.name })),
  ];

  const fromBalance = fromId ? balanceFor(fromId) : null;

  function reset() {
    setFromId(''); setToId(''); setAmount('');
    setDate(todayISO()); setNote(''); setErrors({});
  }

  function handleClose() { reset(); onClose(); }

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!fromId) errs.fromId = 'Select a source account';
    if (!toId)   errs.toId   = 'Select a destination account';
    const amt = Number(amount);
    if (!(amt > 0)) errs.amount = 'Amount must be greater than 0';
    if (fromId && amt > 0 && amt > balanceFor(fromId)) {
      errs.amount = `Insufficient balance (${formatPHP(balanceFor(fromId))} available)`;
    }
    if (!date) errs.date = 'Pick a date';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    addTransfer({
      fromAccountId: fromId,
      toAccountId:   toId,
      accountId:     null,
      categoryId:    null,
      amount:        amt,
      date,
      note:          note.trim(),
    });
    handleClose();
  }

  return (
    <Modal open={open} onClose={handleClose} title="Transfer Between Accounts">
      <form onSubmit={submit} className="space-y-3">
        <div>
          <Select
            label="From"
            value={fromId}
            onChange={e => { setFromId(e.target.value); setToId(''); }}
            options={fromOptions}
          />
          {errors.fromId && <span className="text-xs text-red-500">{errors.fromId}</span>}
          {fromBalance !== null && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Available: {formatPHP(fromBalance)}
            </p>
          )}
        </div>

        <div>
          <Select
            label="To"
            value={toId}
            onChange={e => setToId(e.target.value)}
            options={toOptions}
          />
          {errors.toId && <span className="text-xs text-red-500">{errors.toId}</span>}
        </div>

        <Input
          label="Amount (₱)"
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          error={errors.amount}
          autoFocus
        />

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          error={errors.date}
        />

        <Input
          label="Note (optional)"
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="e.g. Allowance transfer"
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={handleClose}>Cancel</Button>
          <Button type="submit">Transfer</Button>
        </div>
      </form>
    </Modal>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/cards/TransferModal.jsx
git commit -m "feat: add TransferModal with insufficient balance guard"
```

---

## Task 7: Create AccountSummary component

**Files:**
- Create: `src/components/cards/AccountSummary.jsx`

- [ ] **Step 1: Create the component**

Create `src/components/cards/AccountSummary.jsx`:

```jsx
import { Link } from 'react-router-dom';
import { CreditCard, Wallet, Banknote, Building2, Smartphone, ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { useAccounts } from '../../hooks/useAccounts';
import { formatPHP } from '../../lib/format';

const ICONS = { CreditCard, Wallet, Banknote, Building2, Smartphone };

export default function AccountSummary() {
  const { accounts, balanceFor, totalBalance, highestSpender } = useAccounts();
  if (!accounts.length) return null;

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Balance</p>
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-300">
            {formatPHP(totalBalance)}
          </div>
        </div>
        <Link
          to="/cards"
          className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1"
        >
          View all <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <ul className="divide-y divide-brand-100 dark:divide-slate-700/60">
        {accounts.map(a => {
          const Icon = ICONS[a.icon] || CreditCard;
          const isTop = highestSpender?.id === a.id;
          return (
            <li key={a.id} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2 min-w-0">
                <Icon className="w-4 h-4 text-brand-500 shrink-0" />
                <span className="text-sm truncate">{a.name}</span>
                {isTop && <Badge tone="red">Top spender</Badge>}
              </div>
              <span className="text-sm font-medium shrink-0 ml-2">
                {formatPHP(balanceFor(a.id))}
              </span>
            </li>
          );
        })}
      </ul>
    </GlassCard>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/cards/AccountSummary.jsx
git commit -m "feat: add AccountSummary dashboard widget"
```

---

## Task 8: Create Cards page and wire navigation

**Files:**
- Create: `src/pages/Cards.jsx`
- Modify: `src/App.jsx`
- Modify: `src/components/nav/Sidebar.jsx`
- Modify: `src/components/nav/BottomTabs.jsx`

- [ ] **Step 1: Create Cards.jsx**

Create `src/pages/Cards.jsx`:

```jsx
import { useState } from 'react';
import { CreditCard, Pencil, Trash2, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import CardItem from '../components/cards/CardItem';
import CardForm from '../components/cards/CardForm';
import { useAccounts } from '../hooks/useAccounts';
import { formatPHP } from '../lib/format';

const TYPE_LABELS = {
  debit: 'Debit', credit: 'Credit', cash: 'Cash', bank: 'Bank', ewallet: 'E-Wallet',
};

export default function Cards() {
  const { accounts, addAccount, updateAccount, deleteAccount, balanceFor, monthlyExpenseFor } = useAccounts();
  const [formOpen,   setFormOpen]   = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteId,   setDeleteId]   = useState(null);

  function handleAdd(fields) { addAccount(fields); setFormOpen(false); }
  function handleEdit(fields) { updateAccount(editTarget.id, fields); setEditTarget(null); }
  function confirmDelete() { deleteAccount(deleteId); setDeleteId(null); }

  return (
    <>
      <Topbar
        onQuickAdd={() => setFormOpen(true)}
        rightSlot={<h1 className="text-lg font-semibold">Cards & Accounts</h1>}
      />

      <div className="px-4 md:px-6 pb-8 space-y-4">
        {accounts.length === 0 ? (
          <EmptyState
            icon={CreditCard}
            title="No accounts yet"
            description="Add your first card or wallet to start tracking balances."
            action={
              <Button onClick={() => setFormOpen(true)}>
                <Plus className="w-4 h-4" /> Add Account
              </Button>
            }
          />
        ) : (
          <>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory">
              {accounts.map(a => (
                <div key={a.id} className="snap-start">
                  <CardItem account={a} balance={balanceFor(a.id)} />
                </div>
              ))}
            </div>

            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">All Accounts</h3>
                <Button variant="secondary" size="sm" onClick={() => setFormOpen(true)}>
                  <Plus className="w-3 h-3" /> Add
                </Button>
              </div>
              <ul className="divide-y divide-brand-100 dark:divide-slate-700/60">
                {accounts.map(a => {
                  const bal = balanceFor(a.id);
                  const monthlySpent = monthlyExpenseFor(a.id);
                  return (
                    <li key={a.id} className="py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-sm">{a.name}</span>
                            <Badge tone="brand">{TYPE_LABELS[a.type]}</Badge>
                          </div>
                          {a.bankName && (
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {a.bankName}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-semibold">{formatPHP(bal)}</span>
                          <button
                            onClick={() => setEditTarget(a)}
                            className="p-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-slate-800 text-slate-400 hover:text-brand-600"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteId(a.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {a.spendingLimit && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Monthly spending</span>
                            <span>{formatPHP(monthlySpent)} / {formatPHP(a.spendingLimit)}</span>
                          </div>
                          <ProgressBar value={monthlySpent} max={a.spendingLimit} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </>
        )}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Add Account">
        <CardForm onSubmit={handleAdd} onCancel={() => setFormOpen(false)} />
      </Modal>

      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Account">
        {editTarget && (
          <CardForm initial={editTarget} onSubmit={handleEdit} onCancel={() => setEditTarget(null)} />
        )}
      </Modal>

      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Account?">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
          This account will be removed. Linked transactions remain but will lose their source reference.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </>
  );
}
```

- [ ] **Step 2: Add /cards route to App.jsx**

Replace the full content of `src/App.jsx`:

```jsx
import { Routes, Route } from 'react-router-dom';
import AppShell from './layouts/AppShell';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Recurring from './pages/Recurring';
import Settings from './pages/Settings';
import Cards from './pages/Cards';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budgets" element={<Budgets />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/recurring" element={<Recurring />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
```

- [ ] **Step 3: Add Cards to Sidebar.jsx**

Replace the full content of `src/components/nav/Sidebar.jsx`:

```jsx
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, Repeat, Settings, Sparkles, CreditCard } from 'lucide-react';

const links = [
  { to: '/',             label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/budgets',      label: 'Budgets',      icon: Wallet },
  { to: '/goals',        label: 'Goals',        icon: Target },
  { to: '/recurring',    label: 'Recurring',    icon: Repeat },
  { to: '/cards',        label: 'Cards',        icon: CreditCard },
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

- [ ] **Step 4: Add Cards to BottomTabs.jsx**

Replace the full content of `src/components/nav/BottomTabs.jsx`:

```jsx
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, CreditCard } from 'lucide-react';

const tabs = [
  { to: '/',             label: 'Home',    icon: LayoutDashboard },
  { to: '/transactions', label: 'Txns',   icon: ArrowLeftRight },
  { to: '/budgets',      label: 'Budgets', icon: Wallet },
  { to: '/cards',        label: 'Cards',  icon: CreditCard },
  { to: '/goals',        label: 'Goals',  icon: Target },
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

- [ ] **Step 5: Commit**

```bash
git add src/pages/Cards.jsx src/App.jsx src/components/nav/Sidebar.jsx src/components/nav/BottomTabs.jsx
git commit -m "feat: add Cards page and wire navigation"
```

- [ ] **Step 6: Verify**

Run `npm run dev`. Navigate to Cards via sidebar. Confirm empty state renders. Add one account — confirm it appears in both the card strip and list below. Add a second account — confirm both cards are visible via horizontal scroll.

---

## Task 9: Update TransactionForm with Transfer button and PaymentSelector

**Files:**
- Modify: `src/components/transactions/TransactionForm.jsx`

- [ ] **Step 1: Replace TransactionForm**

Replace the full content of `src/components/transactions/TransactionForm.jsx`:

```jsx
import { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import PaymentSelector from '../cards/PaymentSelector';
import { useBudget } from '../../context/BudgetContext';
import { todayISO } from '../../lib/format';

export default function TransactionForm({ initial, onSubmit, onCancel, onTransferMode }) {
  const { state } = useBudget();
  const [type,       setType]       = useState(initial?.type === 'transfer' ? 'expense' : (initial?.type || 'expense'));
  const [amount,     setAmount]     = useState(initial?.amount ?? '');
  const [categoryId, setCategoryId] = useState(initial?.categoryId || '');
  const [date,       setDate]       = useState(initial?.date || todayISO());
  const [note,       setNote]       = useState(initial?.note || '');
  const [accountId,  setAccountId]  = useState(initial?.accountId || '');
  const [errors,     setErrors]     = useState({});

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
    if (!(amt > 0))  errs.amount     = 'Amount must be greater than 0';
    if (!categoryId) errs.categoryId = 'Pick a category';
    if (!date)       errs.date       = 'Pick a date';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({ type, amount: amt, categoryId, date, note: note.trim(), accountId: accountId || null });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className={`grid gap-2 ${onTransferMode ? 'grid-cols-3' : 'grid-cols-2'}`}>
        <Button
          type="button"
          variant={type === 'expense' ? 'primary' : 'secondary'}
          onClick={() => setType('expense')}
        >
          Expense
        </Button>
        <Button
          type="button"
          variant={type === 'income' ? 'primary' : 'secondary'}
          onClick={() => setType('income')}
        >
          Income
        </Button>
        {onTransferMode && (
          <Button type="button" variant="secondary" onClick={onTransferMode}>
            Transfer
          </Button>
        )}
      </div>

      <Input
        label="Amount (₱)"
        type="number"
        step="0.01"
        min="0"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        error={errors.amount}
        autoFocus
      />

      <Select
        label="Category"
        value={categoryId}
        onChange={e => setCategoryId(e.target.value)}
        options={categories.map(c => ({ value: c.id, label: c.name }))}
      />
      {errors.categoryId && <span className="text-xs text-red-500">{errors.categoryId}</span>}

      <PaymentSelector value={accountId} onChange={e => setAccountId(e.target.value)} />

      <Input
        label="Date"
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        error={errors.date}
      />

      <Input
        label="Note (optional)"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="e.g. Lunch with team"
      />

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
git commit -m "feat: add Transfer button and PaymentSelector to TransactionForm"
```

---

## Task 10: Update TransactionRow and Filters for transfer type

**Files:**
- Modify: `src/components/transactions/TransactionRow.jsx`
- Modify: `src/components/transactions/Filters.jsx`

- [ ] **Step 1: Replace TransactionRow.jsx**

Replace the full content of `src/components/transactions/TransactionRow.jsx`:

```jsx
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { MoreVertical, Pencil, Trash2, ArrowLeftRight } from 'lucide-react';
import { useState } from 'react';
import { formatPHP, formatDate } from '../../lib/format';
import { useBudget } from '../../context/BudgetContext';
import { useAccounts } from '../../hooks/useAccounts';

export default function TransactionRow({ tx, onEdit, onDelete }) {
  const { state } = useBudget();
  const { accounts } = useAccounts();
  const [menuOpen, setMenuOpen] = useState(false);

  const isTransfer = tx.type === 'transfer';
  const category   = state.categories.find(c => c.id === tx.categoryId);
  const Icon       = isTransfer ? ArrowLeftRight : ((category && Icons[category.icon]) || Icons.Circle);

  const fromAccount = isTransfer ? accounts.find(a => a.id === tx.fromAccountId) : null;
  const toAccount   = isTransfer ? accounts.find(a => a.id === tx.toAccountId)   : null;

  const amountColor = isTransfer
    ? 'text-slate-600 dark:text-slate-300'
    : tx.type === 'income'
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-slate-900 dark:text-slate-100';

  const sign     = isTransfer ? '⇄' : tx.type === 'income' ? '+' : '-';
  const title    = isTransfer ? (tx.note || 'Transfer') : (tx.note || category?.name || 'Untitled');
  const subtitle = isTransfer
    ? `${fromAccount?.name || 'Unknown'} → ${toAccount?.name || 'Unknown'} · ${formatDate(tx.date)}`
    : `${category?.name || '—'} · ${formatDate(tx.date)}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.15 }}
      className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50/60 dark:hover:bg-slate-800/60 rounded-xl"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
        isTransfer
          ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300'
          : 'bg-brand-50 dark:bg-slate-700 text-brand-600 dark:text-brand-300'
      }`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{title}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</div>
      </div>
      <div className={`font-semibold ${amountColor}`}>{sign} {formatPHP(tx.amount)}</div>
      <div className="relative">
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
        {menuOpen && (
          <div
            className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]"
            onMouseLeave={() => setMenuOpen(false)}
          >
            {!isTransfer && (
              <button
                className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
                onClick={() => { setMenuOpen(false); onEdit(tx); }}
              >
                <Pencil className="w-4 h-4" /> Edit
              </button>
            )}
            <button
              className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
              onClick={() => { setMenuOpen(false); onDelete(tx); }}
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Add transfer option to Filters.jsx type dropdown**

In `src/components/transactions/Filters.jsx`, replace the Type `<Select>` options array:

```jsx
      <Select label="Type" value={type} onChange={e => set('type', e.target.value)} options={[
        { value: 'all',      label: 'All' },
        { value: 'income',   label: 'Income' },
        { value: 'expense',  label: 'Expense' },
        { value: 'transfer', label: 'Transfer' },
      ]} />
```

- [ ] **Step 3: Commit**

```bash
git add src/components/transactions/TransactionRow.jsx src/components/transactions/Filters.jsx
git commit -m "feat: handle transfer display in TransactionRow and add transfer filter"
```

---

## Task 11: Wire TransferModal into Dashboard and Transactions

**Files:**
- Modify: `src/pages/Dashboard.jsx`
- Modify: `src/pages/Transactions.jsx`

- [ ] **Step 1: Update Dashboard.jsx**

Add this import near the top of `src/pages/Dashboard.jsx` (with other imports):

```jsx
import TransferModal from '../components/cards/TransferModal';
import AccountSummary from '../components/cards/AccountSummary';
```

Add this state declaration immediately after `const [addOpen, setAddOpen] = useState(false);`:

```jsx
const [transferOpen, setTransferOpen] = useState(false);
```

Replace the existing `<TransactionForm ... />` inside its Modal with:

```jsx
<TransactionForm
  onSubmit={addTx}
  onCancel={() => setAddOpen(false)}
  onTransferMode={() => { setAddOpen(false); setTransferOpen(true); }}
/>
```

Add `<AccountSummary />` as the first child inside `<div className="px-4 md:px-6 pb-8 space-y-4">`:

```jsx
<div className="px-4 md:px-6 pb-8 space-y-4">
  <AccountSummary />
  {/* KPI cards */}
  ...
```

Add `<TransferModal>` after the closing `</Modal>` of the add transaction modal:

```jsx
<TransferModal open={transferOpen} onClose={() => setTransferOpen(false)} />
```

- [ ] **Step 2: Update Transactions.jsx**

Add these imports near the top of `src/pages/Transactions.jsx`:

```jsx
import TransferModal from '../components/cards/TransferModal';
```

Add state after `const [confirmDel, setConfirmDel] = useState(null);`:

```jsx
const [transferOpen, setTransferOpen] = useState(false);
```

Replace the `<TransactionForm ... />` inside the "Add transaction" Modal with:

```jsx
<TransactionForm
  onSubmit={add}
  onCancel={() => setAddOpen(false)}
  onTransferMode={() => { setAddOpen(false); setTransferOpen(true); }}
/>
```

Add `<TransferModal>` after the final `</Modal>` closing tag:

```jsx
<TransferModal open={transferOpen} onClose={() => setTransferOpen(false)} />
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/Dashboard.jsx src/pages/Transactions.jsx
git commit -m "feat: wire TransferModal and AccountSummary into Dashboard and Transactions"
```

- [ ] **Step 4: End-to-end verify**

Run `npm run dev` and test the following flow:
1. Go to Cards → add "BPI Debit" (debit, ₱5000 initial balance)
2. Go to Cards → add "GCash" (ewallet, ₱2000 initial balance)
3. Confirm Dashboard shows AccountSummary with total ₱7000
4. Open Add Transaction → confirm 3 buttons appear (Expense, Income, Transfer)
5. Add an Expense of ₱500, select BPI Debit as payment source
6. Go to Cards → confirm BPI Debit shows ₱4500
7. Open Add Transaction → click Transfer → TransferModal opens
8. Transfer ₱1000 from GCash to BPI Debit
9. Go to Cards → confirm GCash shows ₱1000 and BPI Debit shows ₱5500
10. Try transferring ₱5000 from GCash (only ₱1000 available) → confirm error blocks submit

---

## Task 12: Update FEATURES.md

**Files:**
- Modify: `FEATURES.md`

- [ ] **Step 1: Replace content**

Replace the full content of `FEATURES.md`:

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add FEATURES.md
git commit -m "docs: add payment methods planned features to FEATURES.md"
```
