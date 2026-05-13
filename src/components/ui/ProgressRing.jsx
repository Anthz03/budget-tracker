export default function ProgressRing({ value = 0, max = 100, size = 72, stroke = 8, children }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke}
          className="text-brand-100 dark:text-slate-700" fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke}
          className="text-brand-600 dark:text-brand-400 transition-all duration-700 ease-out"
          fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
        {children ?? `${Math.round(pct)}%`}
      </div>
    </div>
  );
}
