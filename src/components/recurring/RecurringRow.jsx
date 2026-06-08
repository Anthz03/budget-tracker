import * as Icons from 'lucide-react';
import { MoreVertical, Pencil, Trash2, Check } from 'lucide-react';
import { useState } from 'react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { formatPHP, formatDate } from '../../lib/format';
import { daysUntil } from '../../lib/recurring';
import { useBudget } from '../../context/BudgetContext';

export default function RecurringRow({ item, onMarkPaid, onEdit, onDelete }) {
  const { state } = useBudget();
  const [menuOpen, setMenuOpen] = useState(false);
  const category = state.categories.find(c => c.id === item.categoryId);
  const Icon = (category && Icons[category.icon]) || Icons.Repeat;
  const days = daysUntil(item.nextDue);

  let tone = 'brand', label = `Due in ${days} days`;
  if (days < 0) { tone = 'red'; label = `Overdue ${-days} days`; }
  else if (days === 0) { tone = 'amber'; label = 'Due today'; }
  else if (days <= 3) { tone = 'amber'; label = `Due in ${days} days`; }

  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50/60 dark:hover:bg-slate-800/60 rounded-xl">
      <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{item.name}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400 flex gap-2 items-center">
          <span>{formatPHP(item.amount)} · {item.frequency}</span>
          <Badge tone={tone}>{label}</Badge>
        </div>
        <div className="text-xs text-slate-400">Next: {formatDate(item.nextDue)}</div>
      </div>
      <Button size="sm" variant="secondary" onClick={() => onMarkPaid(item.id)}>
        <Check className="w-4 h-4" /> Mark paid
      </Button>
      <div className="relative">
        <button onClick={() => setMenuOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-slate-700">
          <MoreVertical className="w-4 h-4" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-9 z-10 glass-strong p-1 min-w-[140px]" onMouseLeave={() => setMenuOpen(false)}>
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700"
              onClick={() => { setMenuOpen(false); onEdit(item); }}>
              <Pencil className="w-4 h-4" /> Edit
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-500/15"
              onClick={() => { setMenuOpen(false); onDelete(item); }}>
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
