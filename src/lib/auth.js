// Auth helpers: talk to the backend + persist the JWT in localStorage.
// Keeping this in a plain module (no React) makes it easy to call from anywhere.

import { apiFetch } from './api';

const TOKEN_KEY = 'bt.auth.token';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore quota / private-mode errors — auth still works in-memory for the session.
  }
}

export function register({ name, email, password }) {
  return apiFetch('/api/auth/register', {
    method: 'POST',
    body: { name, email, password },
  });
}

export function login({ email, password }) {
  return apiFetch('/api/auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

export function fetchMe(token) {
  return apiFetch('/api/auth/me', { token });
}
