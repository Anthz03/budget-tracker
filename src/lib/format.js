const PHP = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPHP(amount) {
  const n = Number(amount) || 0;
  return PHP.format(n);
}

export function formatPHPShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 1_000_000) return '₱' + (n / 1_000_000).toFixed(1) + 'M';
  if (Math.abs(n) >= 1_000)     return '₱' + (n / 1_000).toFixed(1) + 'k';
  return PHP.format(n);
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatMonth(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'long' });
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function monthKey(iso) {
  return iso.slice(0, 7);
}

export function daysBetween(fromIso, toIso) {
  const a = new Date(fromIso);
  const b = new Date(toIso);
  return Math.round((b - a) / 86_400_000);
}
