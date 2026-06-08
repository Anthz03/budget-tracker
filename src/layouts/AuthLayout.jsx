// Centered card layout used by /login and /register.
// Intentionally minimal — no sidebar/topbar — so it feels like a separate "shell".

import { Wallet } from 'lucide-react';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-brand-600 grid place-items-center text-white shadow-glass">
            <Wallet className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">Budget Tracker</span>
        </div>

        <div className="glass-strong p-6 md:p-7">
          <h1 className="text-xl font-semibold">{title}</h1>
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
          )}
          <div className="mt-5">{children}</div>
        </div>

        {footer && (
          <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-4">
            {footer}
          </p>
        )}
      </div>
    </div>
  );
}
