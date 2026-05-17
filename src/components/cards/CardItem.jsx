import { CreditCard, Wallet, Banknote, Building2, Smartphone } from 'lucide-react';

const ICONS = { CreditCard, Wallet, Banknote, Building2, Smartphone };

const GRADIENTS = {
  'brand-300':   'from-brand-300 to-brand-400',
  'brand-400':   'from-brand-400 to-brand-500',
  'brand-500':   'from-brand-500 to-brand-600',
  'brand-600':   'from-brand-600 to-brand-700',
  'brand-700':   'from-brand-700 to-brand-800',
  'emerald-500': 'from-emerald-400 to-emerald-600',
  'rose-500':    'from-rose-400 to-rose-600',
  'amber-500':   'from-amber-400 to-amber-600',
};

const TYPE_LABELS = {
  debit: 'Debit', credit: 'Credit', cash: 'Cash', bank: 'Bank', ewallet: 'E-Wallet',
};

export default function CardItem({ account, balance }) {
  const Icon = ICONS[account.icon] || CreditCard;
  const gradient = GRADIENTS[account.color] || 'from-brand-500 to-brand-600';
  const displayBalance = Number(balance || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className={`relative rounded-2xl p-5 bg-gradient-to-br ${gradient} text-white shadow-lg min-w-[220px] w-[220px] shrink-0 select-none`}>
      <div className="flex justify-between items-start mb-6">
        <Icon className="w-7 h-7 opacity-90" />
        <span className="text-xs font-semibold uppercase tracking-widest opacity-75">
          {TYPE_LABELS[account.type] || account.type}
        </span>
      </div>
      <div className="mb-5">
        <div className="text-xs opacity-60 mb-0.5">Balance</div>
        <div className="text-2xl font-bold tracking-tight">₱{displayBalance}</div>
      </div>
      <div className="flex justify-between items-end">
        <div className="min-w-0">
          <div className="text-xs opacity-60">Account</div>
          <div className="text-sm font-semibold truncate max-w-[120px]">{account.name}</div>
        </div>
        {account.lastFour && (
          <div className="text-sm font-mono opacity-70 tracking-widest">•••• {account.lastFour}</div>
        )}
      </div>
    </div>
  );
}
