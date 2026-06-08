# Payment Methods / Cards Management — Design Spec

**Date:** 2026-05-17  
**Status:** Approved  
**Scope:** Frontend-only, localStorage persistence

---

## Overview

Add a "Cards & Accounts" feature that lets users create and manage multiple payment sources (debit cards, credit cards, cash wallets, bank accounts, e-wallets). Transactions optionally link to an account; balances are computed from transaction history. A new Transfer transaction type moves money between accounts.

---

## 1. Data Model

### Account record

```js
{
  id: "uid",
  name: "BPI Debit",        // required, user-defined
  type: "debit",            // "debit" | "credit" | "cash" | "bank" | "ewallet"
  bankName: "BPI",          // optional
  lastFour: "4821",         // auto-generated random 4 digits, locked after creation
  color: "brand-500",       // one of 8 predefined palette keys
  icon: "CreditCard",       // one of 5 predefined lucide icon names
  spendingLimit: 10000,     // optional, monthly limit in ₱
  initialBalance: 5000,     // required, set at creation, never mutated afterward
  notes: "",                // optional freetext
  createdAt: "2026-05-17",
}
```

**Predefined colors (8):** `brand-300`, `brand-400`, `brand-500`, `brand-600`, `brand-700`, `emerald-500`, `rose-500`, `amber-500`

**Predefined icons (5):** `CreditCard`, `Wallet`, `Banknote`, `Building2`, `Smartphone`

### Transaction changes

Existing fields unchanged. Two new optional fields added:

- `accountId: string | null` — set for expense/income transactions linked to an account
- `fromAccountId: string | null` — set only on transfer transactions
- `toAccountId: string | null` — set only on transfer transactions

Transfer transactions use `type: "transfer"` and set `fromAccountId` + `toAccountId`. `accountId` is null on transfers.

### Balance formula (computed, never stored)

```
balance(id) =
  account.initialBalance
  + Σ amount where type==='income'   && accountId === id
  − Σ amount where type==='expense'  && accountId === id
  − Σ amount where type==='transfer' && fromAccountId === id
  + Σ amount where type==='transfer' && toAccountId === id
```

### Storage migration

`migrate()` in `storage.js` adds one line:

```js
state.accounts = state.accounts || [];
```

---

## 2. State Actions

Six new action types added to `reducer.js`:

| Action | Payload | Behavior |
|---|---|---|
| `ACCOUNT_ADD` | account fields | Appends account; auto-generates `lastFour` (random 4 digits) and `id` |
| `ACCOUNT_UPDATE` | `{ id, patch }` | Patches matching account |
| `ACCOUNT_DELETE` | `{ id }` | Removes account; existing transactions retain their `accountId` (orphaned, not deleted) |
| `TRANSFER_ADD` | transfer fields | Appends `{ type:'transfer', fromAccountId, toAccountId, amount, date, note, id }` |
| `TRANSFER_UPDATE` | `{ id, patch }` | Patches matching transfer transaction |
| `TRANSFER_DELETE` | `{ id }` | Removes transfer transaction |

---

## 3. Hook Layer — `useAccounts.js`

Location: `src/hooks/useAccounts.js`

```js
const {
  accounts,         // Account[] from state
  addAccount,       // (fields) => void — dispatches ACCOUNT_ADD, generates lastFour
  updateAccount,    // (id, patch) => void
  deleteAccount,    // (id) => void
  addTransfer,      // (fields) => void — dispatches TRANSFER_ADD
  updateTransfer,   // (id, patch) => void
  deleteTransfer,   // (id) => void
  balanceFor,       // (id: string) => number — memoized
  totalBalance,     // number — sum of all balanceFor values
  highestSpender,   // Account | null — account with most expense spend current month
} = useAccounts();
```

`balanceFor` and derived values use `useMemo` over `state.transactions`. No balance stored on account records.

---

## 4. New Page — `/cards`

**File:** `src/pages/Cards.jsx`

Layout:
1. `Topbar` with "Cards & Accounts" title and "+ Add Account" button
2. Horizontal scroll strip of `CardItem` components (fintech card visual)
3. Vertical list below with name, balance, type badge, edit/delete per account
4. `EmptyState` (existing component) when `accounts.length === 0`

---

## 5. New Components

All in `src/components/cards/`:

### `CardItem.jsx`
- Fintech-style card tile (rounded-2xl, gradient background from chosen color)
- Shows: account name, masked number (`•••• lastFour`), balance, type icon
- Clicking selects/highlights the card (future use)

### `CardForm.jsx`
- Modal form for add/edit
- Fields: Name (required), Type (required select), Bank Name (optional), Color (8-swatch grid), Icon (5-icon grid), Spending Limit (optional), Initial Balance (required, default 0), Notes (optional)
- `lastFour` not shown — auto-generated on submit

### `PaymentSelector.jsx`
- Dropdown component used inside `TransactionForm`
- Label: "Paid using"
- Options: blank/none + each account with icon and name
- Only rendered for expense/income types; hidden for transfer

### `TransferModal.jsx`
- Standalone modal (not embedded in TransactionForm)
- Fields: From account (required select), To account (required select, must differ from From), Amount (required, validates `amount ≤ balanceFor(fromAccountId)`), Date, Note
- Shows remaining balance on the From account as helper text
- On submit: dispatches `TRANSFER_ADD`

### `AccountSummary.jsx`
- Dashboard widget
- Shows total balance (large, prominent)
- Per-account row: icon, name, individual balance
- "Highest spender" badge on the relevant account row
- "View all →" link to `/cards`
- Renders nothing when `accounts.length === 0`

---

## 6. Changes to Existing Files

| File | Change |
|---|---|
| `src/App.jsx` | Add `<Route path="/cards" element={<Cards />} />` |
| `src/components/nav/Sidebar.jsx` | Add Cards entry with `CreditCard` icon |
| `src/components/nav/BottomTabs.jsx` | Add Cards tab with `CreditCard` icon |
| `src/components/transactions/TransactionForm.jsx` | Add Transfer button to type toggle; add `PaymentSelector` for expense/income; Transfer button opens `TransferModal` instead of submitting inline |
| `src/pages/Dashboard.jsx` | Add `<AccountSummary />` widget above KPI cards |
| `src/context/reducer.js` | Add 6 new action cases |
| `src/lib/storage.js` | Add `state.accounts = state.accounts \|\| []` to `migrate()` |
| `FEATURES.md` | Move items between sections per spec |

---

## 7. UX Flow

### Adding an account
1. User navigates to `/cards`
2. Clicks "+ Add Account"
3. `CardForm` modal opens; fills fields
4. Submit → `addAccount()` → `ACCOUNT_ADD` dispatched → account appears in list

### Adding expense/income with payment source
1. Open Add Transaction (from Dashboard FAB or Transactions page)
2. Select Expense or Income
3. `PaymentSelector` appears — user optionally picks an account
4. Submit → transaction stored with `accountId` (or null if skipped)
5. `balanceFor` recomputes automatically on next render

### Transfer
1. In Add Transaction modal, user clicks "Transfer"
2. `TransferModal` opens
3. Selects From and To accounts, enters amount
4. If `amount > balanceFor(fromAccountId)`: inline error, blocked
5. Submit → `TRANSFER_ADD` dispatched → both account balances recompute

### Delete account
1. On `/cards`, user clicks delete icon on an account
2. Inline confirmation: "Delete this account? Transactions remain."
3. Confirm → `ACCOUNT_DELETE` dispatched → account removed, transactions orphaned

### Spending progress on CardItem
- Shown only when `account.spendingLimit` is set
- `progress = currentMonthExpenses(accountId) / spendingLimit`
- Uses existing `ProgressBar` component

---

## 8. Validation Rules

- Transfer amount must be ≤ `balanceFor(fromAccountId)` — hard block with error message
- Transfer From ≠ To — select options filter out the selected From account
- Account name required, max 40 chars
- Last 4 digits auto-generated (random), never editable
- Initial balance required (default 0, non-negative)
- Spending limit optional, must be > 0 if provided

---

## 9. FEATURES.md Update

Move per requirements:

```md
## Planned Features
- [ ] Payment Methods / Cards Management
- [ ] Transfer Between Accounts
- [ ] Transaction Source Selection
- [ ] Account Balance Dashboard
```

Items move to In Progress during implementation, then Completed on merge.

---

## 10. Folder Structure

```
src/
  components/
    cards/
      CardItem.jsx
      CardForm.jsx
      PaymentSelector.jsx
      TransferModal.jsx
      AccountSummary.jsx
  hooks/
    useAccounts.js        (new)
  pages/
    Cards.jsx             (new)
```

No backend. All data in `localStorage` under existing key `budgetTracker:v1`.
