const variants = {
  primary:   'bg-brand-600 hover:bg-brand-500 text-white shadow-glass',
  secondary: 'bg-white/70 hover:bg-white border border-brand-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:border-brand-500/20',
  ghost:     'hover:bg-brand-50 text-slate-700 dark:hover:bg-slate-800 dark:text-slate-200',
  danger:    'bg-red-500 hover:bg-red-600 text-white',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-5 py-2.5 text-base rounded-xl',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-medium transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
