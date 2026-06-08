import { useEffect, useRef } from 'react';
import { saveState } from '../lib/storage';

// Debounced persistence. We re-run on every state change but only actually
// write 200ms after the last edit, which keeps localStorage writes cheap.
export function usePersistedState(state, userId) {
  const timer = useRef(null);
  useEffect(() => {
    if (userId == null) return; // anonymous — nothing to persist
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => saveState(userId, state), 200);
    return () => clearTimeout(timer.current);
  }, [state, userId]);
}
