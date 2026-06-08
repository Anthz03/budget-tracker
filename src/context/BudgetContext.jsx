import { createContext, useContext, useReducer } from 'react';
import { reducer } from './reducer';
import { loadState } from '../lib/storage';
import { usePersistedState } from '../hooks/useLocalStorage';

const BudgetCtx = createContext(null);

// `userId` scopes both the initial load and the persistence write.
// The wrapping <UserDataShell /> in routes ensures the provider is remounted
// (via React `key`) whenever the logged-in user changes, so state is never
// shared between accounts.
export function BudgetProvider({ userId, children }) {
  const [state, dispatch] = useReducer(reducer, userId, loadState);
  usePersistedState(state, userId);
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
