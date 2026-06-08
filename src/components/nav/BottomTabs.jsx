import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, Target, CreditCard } from 'lucide-react';

const tabs = [
  { to: '/',             label: 'Home',    icon: LayoutDashboard },
  { to: '/transactions', label: 'Txns',   icon: ArrowLeftRight },
  { to: '/budgets',      label: 'Budgets', icon: Wallet },
  { to: '/cards',        label: 'Cards',  icon: CreditCard },
  { to: '/goals',        label: 'Goals',  icon: Target },
];

export default function BottomTabs() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 glass-strong rounded-none border-t flex justify-around px-2 py-2">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center text-[11px] gap-0.5 px-3 py-1 rounded-lg
            ${isActive ? 'text-brand-600' : 'text-slate-500 dark:text-slate-400'}`
          }
        >
          <Icon className="w-5 h-5" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
