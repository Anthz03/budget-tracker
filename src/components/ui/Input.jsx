export default function Input({ label, error, className = '', id, ...rest }) {
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <label htmlFor={inputId} className="block space-y-1">
      {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <input
        id={inputId}
        className={`w-full rounded-xl border border-brand-100 bg-white/80 px-3 py-2 text-sm
          placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-400
          dark:bg-slate-800/60 dark:border-brand-500/20 dark:text-slate-100
          ${error ? 'border-red-400 focus:ring-red-300' : ''} ${className}`}
        {...rest}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}
