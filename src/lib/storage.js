import { seedState } from './seed';

// Per-user data is namespaced like `budgetTracker:v1:user-7`.
// The legacy key (no userId, from before auth existed) is migrated to the
// first user who has no data of their own — so existing local data isn't lost.
const LEGACY_KEY = 'budgetTracker:v1';
const KEY_PREFIX = 'budgetTracker:v1:user-';
const CURRENT_VERSION = 1;

function keyForUser(userId) {
  return `${KEY_PREFIX}${userId}`;
}

export function loadState(userId) {
  // Guard: without a user we have nothing to load — return fresh seed state.
  if (userId == null) return seedState();

  try {
    const userKey = keyForUser(userId);
    const raw = localStorage.getItem(userKey);
    if (raw) return migrate(JSON.parse(raw));

    // First time this user is loading on this browser — try to inherit the
    // pre-auth legacy data exactly once, then delete the legacy key so other
    // users on the same browser start fresh.
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const state = migrate(JSON.parse(legacy));
      localStorage.removeItem(LEGACY_KEY);
      localStorage.setItem(userKey, JSON.stringify(state));
      return state;
    }

    return seedState();
  } catch (err) {
    console.error('Failed to load state, reseeding:', err);
    return seedState();
  }
}

export function saveState(userId, state) {
  if (userId == null) return; // never persist anonymous state
  try {
    localStorage.setItem(keyForUser(userId), JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}

export function clearState(userId) {
  if (userId == null) return;
  localStorage.removeItem(keyForUser(userId));
}

function migrate(state) {
  if (!state || typeof state !== 'object') return seedState();
  if (!state.version) state.version = CURRENT_VERSION;
  state.transactions = state.transactions || [];
  state.categories   = state.categories   || seedState().categories;
  state.budgets      = state.budgets      || [];
  state.goals        = state.goals        || [];
  state.recurring    = state.recurring    || [];
  state.settings     = state.settings     || { theme: 'light' };
  state.accounts = state.accounts || [];
  return state;
}
