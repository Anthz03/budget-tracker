// Auth state provider for the whole app.
// Wraps children with AuthContext containing { user, status, error, register, login, logout }.
// status: 'loading' (rehydrating) | 'authenticated' | 'anonymous'

import { useEffect, useState, useCallback } from 'react';
import { AuthContext } from './authContext';
import {
  getStoredToken,
  setStoredToken,
  fetchMe,
  login as apiLogin,
  register as apiRegister,
} from '../lib/auth';

export function AuthProvider({ children }) {
  // Read the stored token once on mount. If it exists we start in 'loading'
  // while we validate it against the backend; otherwise we're 'anonymous' immediately.
  const initialToken = getStoredToken();
  const [token, setToken] = useState(initialToken);
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(initialToken ? 'loading' : 'anonymous');
  const [error, setError] = useState(null);

  // Whenever we have a token, validate it via /me.
  // Callers that clear the token (logout / login failure) also reset user+status
  // directly, so this effect only needs to handle the "have token" path.
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetchMe(token)
      .then((u) => {
        if (cancelled) return;
        setUser(u);
        setStatus('authenticated');
      })
      .catch(() => {
        if (cancelled) return;
        setStoredToken(null);
        setToken(null);
        setUser(null);
        setStatus('anonymous');
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = useCallback(async ({ email, password }) => {
    setError(null);
    try {
      const { token: newToken, user: newUser } = await apiLogin({ email, password });
      setStoredToken(newToken);
      setToken(newToken);
      setUser(newUser);
      setStatus('authenticated');
      return { ok: true };
    } catch (err) {
      setError(err.message);
      return { ok: false, error: err.message };
    }
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    setError(null);
    try {
      await apiRegister({ name, email, password });
      // Auto-login after a successful register — nicer UX than asking again.
      return login({ email, password });
    } catch (err) {
      setError(err.message);
      return { ok: false, error: err.message };
    }
  }, [login]);

  const logout = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
    setStatus('anonymous');
    setError(null);
  }, []);

  const value = { user, status, error, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
