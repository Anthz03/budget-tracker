import * as Icons from 'lucide-react';
import { MoreVertical, Pencil, Trash2, Plus } from 'lucide-react';
import { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import ProgressRing from '../ui/ProgressRing';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import { formatPHP, formatDate, daysBetween, todayISO } from '../../lib/format';

export default function GoalCard({ goal, onContribute, onEdit, onDelete }) {
  const Icon = Icons[goal.icon] || Icons.Target;
  const [menuOpen, setMenuOpen] = useState(false);
  const [contribOpen, setContribOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const pct = goal.target > 0 ? (goal.saved / goal.target) * 100 : 0;
  const daysLeft = goal.deadline ? daysBetween(todayISO(), goal.deadline) : null;

  function submit(e) {
    e.preventDefault();
    const n = Number(amount);
    if (!(n > 0)) return setError('Amount must be greater than 0');
    onContribute(goal.id, n);
    setAmount(''); setError(''); setContribOpen(false);
  }

  return (
    <>
      <GlassCard className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-300">
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate">{goal.name}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {formatPHP(goal.saved)} of {formatPHP(goal.target)}
              {goal.deadline && ` · ${daysLeft >= 0 ? `${daysLeft} days left` : `${-daysLeft} days overdue`}`}
            </div>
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
        <div className="flex items-center justify-between">
          <ProgressRing value={goal.saved} max={goal.target} size={64} stroke={7} />
          <Button onClick={() => setContribOpen(true)} size="sm"><Plus className="w-4 h-4" /> Contribute</Button>
        </div>
        {goal.deadline && (
          <div className="text-xs text-slate-500 dark:text-slate-400">Target by {formatDate(goal.deadline)}</div>
        )}
      </GlassCard>

      <Modal open={contribOpen} onClose={() => setContribOpen(false)} title={`Contribute to "${goal.name}"`}>
        <form onSubmit={submit} className="space-y-3">
          <Input label="Amount (₱)" type="number" step="0.01" min="0" value={amount}
            onChange={e => setAmount(e.target.value)} error={error} autoFocus />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            This will also create an expense transaction in the "Savings" category.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setContribOpen(false)}>Cancel</Button>
            <Button type="submit">Contribute</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
