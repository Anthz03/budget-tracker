import { seedState } from './seed';

const KEY = 'budgetTracker:v1';
const CURRENT_VERSION = 1;

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    return migrate(parsed);
  } catch (err) {
    console.error('Failed to load state, reseeding:', err);
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}

export function clearState() {
  localStorage.removeItem(KEY);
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
