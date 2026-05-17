import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, Repeat, Settings, Sparkles, CreditCard } from 'lucide-react';

const links = [
  { to: '/',             label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/budgets',      label: 'Budgets',      icon: Wallet },
  { to: '/goals',        label: 'Goals',        icon: Target },
  { to: '/recurring',    label: 'Recurring',    icon: Repeat },
  { to: '/cards',        label: 'Cards',        icon: CreditCard },
  { to: '/settings',     label: 'Settings',     icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 p-4 gap-2">
      <div className="flex items-center gap-2 px-3 py-2 mb-4">
        <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-glass">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <div className="font-bold text-slate-900 dark:text-white">BudgetTracker</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Personal finance</div>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition
              ${isActive
                ? 'bg-brand-600 text-white shadow-glass'
                : 'text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-slate-800'}`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
