import { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { monthKey } from '../lib/format';

export function useMonthlySummary(monthIso) {
  const { state } = useBudget();
  const month = monthIso || monthKey(new Date().toISOString());

  return useMemo(() => {
    let income = 0, expense = 0;
    const balanceAll = state.transactions.reduce((acc, t) => {
      if (t.type === 'transfer') return acc;
      return acc + (t.type === 'income' ? Number(t.amount) : -Number(t.amount));
    }, 0);

    const expenseByCategory = {};
    for (const t of state.transactions) {
      if (t.type === 'transfer') continue;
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
      if (t.type === 'transfer') continue;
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
