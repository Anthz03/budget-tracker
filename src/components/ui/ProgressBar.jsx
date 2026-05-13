export default function ProgressBar({ value = 0, max = 100, className = '' }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  let bar = 'bg-brand-500';
  if (pct >= 100) bar = 'bg-red-500';
  else if (pct >= 80) bar = 'bg-amber-500';
  return (
    <div className={`h-2 w-full rounded-full bg-brand-50 dark:bg-slate-700 overflow-hidden ${className}`}>
      <div
        className={`h-full ${bar} transition-all duration-500 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
