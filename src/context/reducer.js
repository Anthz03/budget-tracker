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
  ACCOUNT_ADD: 'ACCOUNT_ADD',
  ACCOUNT_UPDATE: 'ACCOUNT_UPDATE',
  ACCOUNT_DELETE: 'ACCOUNT_DELETE',
  TRANSFER_ADD: 'TRANSFER_ADD',
  TRANSFER_UPDATE: 'TRANSFER_UPDATE',
  TRANSFER_DELETE: 'TRANSFER_DELETE',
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

    case 'SETTINGS_UPDATE':
      return { ...state, settings: { ...state.settings, ...action.payload.patch } };

    case 'STATE_REPLACE':
      return { ...action.payload };

    default:
      return state;
  }
}
