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
