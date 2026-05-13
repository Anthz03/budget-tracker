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
