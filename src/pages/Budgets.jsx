import { useMemo, useState } from 'react';
import { Wallet, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import MonthSwitcher from '../components/nav/MonthSwitcher';
import BudgetCard from '../components/budgets/BudgetCard';
import BudgetForm from '../components/budgets/BudgetForm';
import { useBudget } from '../context/BudgetContext';
import { monthKey } from '../lib/format';

export default function Budgets() {
  const { state, dispatch } = useBudget();
  const [month, setMonth] = useState(monthKey(new Date().toISOString()));
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const spentByCategory = useMemo(() => {
    const map = {};
    for (const t of state.transactions) {
      if (t.type !== 'expense') continue;
      if (monthKey(t.date) !== month) continue;
      map[t.categoryId] = (map[t.categoryId] || 0) + Number(t.amount);
    }
    return map;
  }, [state.transactions, month]);

  function add(payload)    { dispatch({ type: 'BUDGET_UPSERT', payload }); setAddOpen(false); }
  function update(payload) { dispatch({ type: 'BUDGET_UPSERT', payload }); setEditing(null); }
  function remove()        { dispatch({ type: 'BUDGET_DELETE', payload: { id: confirmDel.id } }); setConfirmDel(null); }

  return (
    <>
      <Topbar rightSlot={
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold">Budgets</h1>
          <MonthSwitcher value={month} onChange={setMonth} />
        </div>
      } />
      <div className="px-4 md:px-6 pb-8">
        {state.budgets.length === 0 ? (
          <EmptyState
            icon={Wallet}
            title="No budgets yet"
            description="Set a monthly limit per category to see progress."
            action={<Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" /> Add budget</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.budgets.map(b => {
              const cat = state.categories.find(c => c.id === b.categoryId);
              return (
                <BudgetCard
                  key={b.id}
                  budget={b}
                  category={cat}
                  spent={spentByCategory[b.categoryId] || 0}
                  onEdit={() => setEditing(b)}
                  onDelete={() => setConfirmDel(b)}
                />
              );
            })}
            <button
              onClick={() => setAddOpen(true)}
              className="glass border-dashed border-2 border-brand-200 dark:border-brand-500/30 flex flex-col items-center justify-center min-h-[160px] text-brand-600 dark:text-brand-300 hover:bg-brand-50/40"
            >
              <Plus className="w-6 h-6" />
              <span className="text-sm font-medium mt-1">Add budget</span>
            </button>
          </div>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add budget">
        <BudgetForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit budget">
        {editing && <BudgetForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete budget?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">The category will no longer be tracked against a limit.</p>
      </Modal>
    </>
  );
}
