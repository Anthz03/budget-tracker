import { useEffect, useRef } from 'react';
import { saveState } from '../lib/storage';

export function usePersistedState(state) {
  const timer = useRef(null);
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => saveState(state), 200);
    return () => clearTimeout(timer.current);
  }, [state]);
}
