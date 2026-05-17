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
      if (categoryIds.length > 0 && t.type !== 'transfer' && !categoryIds.includes(t.categoryId)) return false;
      if (q && !(t.note || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.transactions, from, to, categoryIds, type, search]);
}
