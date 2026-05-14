import { useState } from 'react';
import { Repeat, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import RecurringRow from '../components/recurring/RecurringRow';
import RecurringForm from '../components/recurring/RecurringForm';
import { useBudget } from '../context/BudgetContext';

export default function Recurring() {
  const { state, dispatch } = useBudget();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const sorted = [...state.recurring].sort((a, b) => a.nextDue.localeCompare(b.nextDue));

  function add(payload)    { dispatch({ type: 'RECURRING_ADD', payload }); setAddOpen(false); }
  function update(payload) { dispatch({ type: 'RECURRING_UPDATE', payload: { id: editing.id, patch: payload } }); setEditing(null); }
  function remove()        { dispatch({ type: 'RECURRING_DELETE', payload: { id: confirmDel.id } }); setConfirmDel(null); }
  function markPaid(id)    { dispatch({ type: 'RECURRING_MARK_PAID', payload: { id } }); }

  return (
    <>
      <Topbar
        rightSlot={<h1 className="text-lg font-semibold">Recurring</h1>}
        onQuickAdd={() => setAddOpen(true)}
      />
      <div className="px-4 md:px-6 pb-8">
        {sorted.length === 0 ? (
          <EmptyState
            icon={Repeat}
            title="No recurring expenses"
            description="Add subscriptions or bills you pay on a schedule."
            action={<Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" /> Add recurring</Button>}
          />
        ) : (
          <GlassCard className="!p-2">
            <div className="flex flex-col">
              {sorted.map(item => (
                <RecurringRow
                  key={item.id}
                  item={item}
                  onMarkPaid={markPaid}
                  onEdit={setEditing}
                  onDelete={setConfirmDel}
                />
              ))}
            </div>
          </GlassCard>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add recurring expense">
        <RecurringForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit recurring expense">
        {editing && <RecurringForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete recurring expense?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">Past payments remain in your transaction history.</p>
      </Modal>
    </>
  );
}
