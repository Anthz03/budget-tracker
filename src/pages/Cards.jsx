import { useState } from 'react';
import { CreditCard, Pencil, Trash2, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import CardItem from '../components/cards/CardItem';
import CardForm from '../components/cards/CardForm';
import { useAccounts } from '../hooks/useAccounts';
import { formatPHP } from '../lib/format';

const TYPE_LABELS = {
  debit: 'Debit', credit: 'Credit', cash: 'Cash', bank: 'Bank', ewallet: 'E-Wallet',
};

export default function Cards() {
  const { accounts, addAccount, updateAccount, deleteAccount, balanceFor, monthlyExpenseFor } = useAccounts();
  const [formOpen,   setFormOpen]   = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteId,   setDeleteId]   = useState(null);

  function handleAdd(fields) { addAccount(fields); setFormOpen(false); }
  function handleEdit(fields) { updateAccount(editTarget.id, fields); setEditTarget(null); }
  function confirmDelete() { deleteAccount(deleteId); setDeleteId(null); }

  return (
    <>
      <Topbar
        onQuickAdd={() => setFormOpen(true)}
        rightSlot={<h1 className="text-lg font-semibold">Cards & Accounts</h1>}
      />

      <div className="px-4 md:px-6 pb-8 space-y-4">
        {accounts.length === 0 ? (
          <EmptyState
            icon={CreditCard}
            title="No accounts yet"
            description="Add your first card or wallet to start tracking balances."
            action={
              <Button onClick={() => setFormOpen(true)}>
                <Plus className="w-4 h-4" /> Add Account
              </Button>
            }
          />
        ) : (
          <>
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 py-6 -my-6">
              {accounts.map(a => (
                <div key={a.id} className="snap-start">
                  <CardItem account={a} balance={balanceFor(a.id)} />
                </div>
              ))}
            </div>

            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">All Accounts</h3>
                <Button variant="secondary" size="sm" onClick={() => setFormOpen(true)}>
                  <Plus className="w-3 h-3" /> Add
                </Button>
              </div>
              <ul className="divide-y divide-brand-100 dark:divide-slate-700/60">
                {accounts.map(a => {
                  const bal = balanceFor(a.id);
                  const monthlySpent = monthlyExpenseFor(a.id);
                  return (
                    <li key={a.id} className="py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-sm">{a.name}</span>
                            <Badge tone="brand">{TYPE_LABELS[a.type]}</Badge>
                          </div>
                          {a.bankName && (
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {a.bankName}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-semibold">{formatPHP(bal)}</span>
                          <button
                            aria-label={`Edit ${a.name}`}
                            onClick={() => setEditTarget(a)}
                            className="p-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-slate-800 text-slate-400 hover:text-brand-600"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            aria-label={`Delete ${a.name}`}
                            onClick={() => setDeleteId(a.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {a.spendingLimit && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Monthly spending</span>
                            <span>{formatPHP(monthlySpent)} / {formatPHP(a.spendingLimit)}</span>
                          </div>
                          <ProgressBar value={monthlySpent} max={a.spendingLimit} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </>
        )}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Add Account">
        <CardForm onSubmit={handleAdd} onCancel={() => setFormOpen(false)} />
      </Modal>

      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Account">
        {editTarget && (
          <CardForm initial={editTarget} onSubmit={handleEdit} onCancel={() => setEditTarget(null)} />
        )}
      </Modal>

      <Modal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Account?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This account will be removed. Linked transactions remain but will lose their source reference.
        </p>
      </Modal>
    </>
  );
}
