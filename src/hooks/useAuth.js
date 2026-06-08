// Convenience hook for consuming AuthContext.
// Lives in its own file so AuthContext.jsx can export only the component
// (required for Vite's React Fast Refresh).

import { useContext } from 'react';
import { AuthContext } from '../context/authContext';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
