import { motion } from 'framer-motion';
import {
  MoreVertical, Pencil, Trash2, ArrowLeftRight, Circle,
  UtensilsCrossed, Car, Receipt, ShoppingBag, Music, HeartPulse, PiggyBank,
  Briefcase, Laptop, Coins,
  ShoppingCart, Utensils, Zap, Heart, Home, Shirt,
  Gamepad2, BookOpen, Plane, Gift, Coffee, TrendingUp, DollarSign,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const CATEGORY_ICONS = {
  UtensilsCrossed, Car, Receipt, ShoppingBag, Music, HeartPulse, PiggyBank,
  Briefcase, Laptop, Coins, Circle,
  ShoppingCart, Utensils, Zap, Heart, Home, Shirt,
  Gamepad2, BookOpen, Plane, Gift, Coffee, TrendingUp, DollarSign,
};
import { formatPHP, formatDate } from '../../lib/format';
import { useBudget } from '../../context/BudgetContext';
import { useAccounts } from '../../hooks/useAccounts';

export default function TransactionRow({ tx, onEdit, onDelete }) {
  const { state } = useBudget();
  const { accounts } = useAccounts();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [menuOpen]);

  const isTransfer = tx.type === 'transfer';
  const category   = state.categories.find(c => c.id === tx.categoryId);
  const Icon       = isTransfer ? ArrowLeftRight : (CATEGORY_ICONS[category?.icon] || Circle);

  const fromAccount = isTransfer ? accounts.find(a => a.id === tx.fromAccountId) : null;
  const toAccount   = isTransfer ? accounts.find(a => a.id === tx.toAccountId)   : null;

  const amountColor = isTransfer
    ? 'text-slate-600 dark:text-slate-300'
    : tx.type === 'income'
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-slate-900 dark:text-slate-100';

  const sign     = isTransfer ? '⇄' : tx.type === 'income' ? '+' : '-';
  const title    = isTransfer ? (tx.note || 'Transfer') : (tx.note || category?.name || 'Untitled');
  const subtitle = isTransfer
    ? `${fromAccount?.name || 'Unknown'} → ${toAccount?.name || 'Unknown'} · ${formatDate(tx.date)}`
    : `${category?.name || '—'} · ${formatDate(tx.date)}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.15 }}
      className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50/60 dark:hover:bg-slate-800/60 rounded-xl"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
        isTransfer
          ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300'
          : 'bg-brand-50 dark:bg-slate-700 text-brand-600 dark:text-brand-300'
      }`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{title}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</div>
      </div>
      <div className={`font-semibold ${amountColor}`}>{sign} {formatPHP(tx.amount)}</div>
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
        {menuOpen && (
          <div
            className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]"
          >
            {!isTransfer && (
              <button
                className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
                onClick={() => { setMenuOpen(false); onEdit(tx); }}
              >
                <Pencil className="w-4 h-4" /> Edit
              </button>
            )}
            <button
              className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
              onClick={() => { setMenuOpen(false); onDelete(tx); }}
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
