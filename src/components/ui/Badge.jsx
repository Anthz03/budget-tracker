const tones = {
  brand:  'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300',
  green:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  amber:  'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  red:    'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  slate:  'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
};

export default function Badge({ tone = 'brand', children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
