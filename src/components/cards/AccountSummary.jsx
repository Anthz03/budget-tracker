import { Link } from 'react-router-dom';
import { CreditCard, Wallet, Banknote, Building2, Smartphone, ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { useAccounts } from '../../hooks/useAccounts';
import { formatPHP } from '../../lib/format';

const ICONS = { CreditCard, Wallet, Banknote, Building2, Smartphone };

export default function AccountSummary() {
  const { accounts, balanceFor, totalBalance, highestSpender } = useAccounts();
  if (!accounts.length) return null;

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Balance</p>
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-300">
            {formatPHP(totalBalance)}
          </div>
        </div>
        <Link
          to="/cards"
          className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1"
        >
          View all <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <ul className="divide-y divide-brand-100 dark:divide-slate-700/60">
        {accounts.map(a => {
          const Icon = ICONS[a.icon] || CreditCard;
          const isTop = highestSpender?.id === a.id;
          return (
            <li key={a.id} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2 min-w-0">
                <Icon className="w-4 h-4 text-brand-500 shrink-0" />
                <span className="text-sm truncate">{a.name}</span>
                {isTop && <Badge tone="red">Top spender</Badge>}
              </div>
              <span className="text-sm font-medium shrink-0 ml-2">
                {formatPHP(balanceFor(a.id))}
              </span>
            </li>
          );
        })}
      </ul>
    </GlassCard>
  );
}
