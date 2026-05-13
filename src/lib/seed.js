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
