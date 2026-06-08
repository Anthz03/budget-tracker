import { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { uid } from '../lib/id';
import { todayISO, monthKey } from '../lib/format';

export function useAccounts() {
  const { state, dispatch } = useBudget();
  const accounts = useMemo(() => state.accounts || [], [state.accounts]);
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
