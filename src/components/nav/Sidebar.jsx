import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, Repeat, Settings, Sparkles, CreditCard } from 'lucide-react';

const sections = [
  {
    label: 'Overview',
    links: [
      { to: '/',             label: 'Dashboard',    icon: LayoutDashboard },
      { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
    ],
  },
  {
    label: 'Finance',
    links: [
      { to: '/budgets',   label: 'Budgets',   icon: Wallet },
      { to: '/goals',     label: 'Goals',     icon: Target },
      { to: '/recurring', label: 'Recurring', icon: Repeat },
    ],
  },
  {
    label: 'Accounts',
    links: [
      { to: '/cards', label: 'Cards', icon: CreditCard },
    ],
  },
  {
    label: 'System',
    links: [
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

function NavItem({ to, label, icon: Icon }) {
  return (
    <NavLink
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
  );
}

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 p-4 gap-2">
      <div className="flex items-center gap-2 px-3 py-2 mb-2">
        <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-glass">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <div className="font-bold text-slate-900 dark:text-white">BudgetTracker</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Personal finance</div>
        </div>
      </div>

      <nav className="flex flex-col gap-4">
        {sections.map(({ label, links }) => (
          <div key={label}>
            <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {label}
            </p>
            <div className="flex flex-col gap-0.5">
              {links.map(link => (
                <NavItem key={link.to} {...link} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
