// Tiny fetch wrapper for the backend API.
// - Resolves to VITE_API_URL (falls back to http://localhost:5000 for dev).
// - Always sends + parses JSON.
// - Throws an Error whose `.status` is the HTTP status, so callers can branch.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function apiFetch(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // Network error (server down, DNS, etc.) — give the UI something friendlier.
    const err = new Error('Could not reach the server. Is the backend running?');
    err.status = 0;
    throw err;
  }

  // Some endpoints (rare) return no body; guard against that.
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const err = new Error(data?.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}
