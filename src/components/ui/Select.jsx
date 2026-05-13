export default function Select({ label, options = [], className = '', id, ...rest }) {
  const selectId = id || `sel-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <label htmlFor={selectId} className="block space-y-1">
      {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <select
        id={selectId}
        className={`w-full rounded-xl border border-brand-100 bg-white/80 px-3 py-2 text-sm
          focus:outline-none focus:ring-2 focus:ring-brand-500/40
          dark:bg-slate-800/60 dark:border-brand-500/20 dark:text-slate-100 ${className}`}
        {...rest}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}
