import * as Icons from 'lucide-react';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';
import { formatPHP } from '../../lib/format';

export default function BudgetCard({ budget, category, spent, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const Icon = (category && Icons[category.icon]) || Icons.Circle;
  const pct = budget.monthlyLimit > 0 ? (spent / budget.monthlyLimit) * 100 : 0;
  let tone = 'brand';
  if (pct >= 100) tone = 'red';
  else if (pct >= 80) tone = 'amber';

  return (
    <GlassCard className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{category?.name || 'Category'}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Monthly limit {formatPHP(budget.monthlyLimit)}</div>
        </div>
        <div className="relative">
          <button onClick={() => setMenuOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700">
            <MoreVertical className="w-4 h-4" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]" onMouseLeave={() => setMenuOpen(false)}>
              <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
                onClick={() => { setMenuOpen(false); onEdit(); }}>
                <Pencil className="w-4 h-4" /> Edit
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
                onClick={() => { setMenuOpen(false); onDelete(); }}>
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
      <ProgressBar value={spent} max={budget.monthlyLimit} />
      <div className="flex justify-between text-sm">
        <span className="font-semibold">{formatPHP(spent)} <span className="text-slate-500 dark:text-slate-400 font-normal">spent</span></span>
        <Badge tone={tone}>{Math.round(pct)}%</Badge>
      </div>
    </GlassCard>
  );
}
