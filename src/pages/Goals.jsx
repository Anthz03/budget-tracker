import { useState } from 'react';
import { Target, Plus } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import GoalCard from '../components/goals/GoalCard';
import GoalForm from '../components/goals/GoalForm';
import { useBudget } from '../context/BudgetContext';

export default function Goals() {
  const { state, dispatch } = useBudget();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  function add(payload)    { dispatch({ type: 'GOAL_ADD', payload }); setAddOpen(false); }
  function update(payload) { dispatch({ type: 'GOAL_UPDATE', payload: { id: editing.id, patch: payload } }); setEditing(null); }
  function remove()        { dispatch({ type: 'GOAL_DELETE', payload: { id: confirmDel.id } }); setConfirmDel(null); }
  function contribute(id, amount) { dispatch({ type: 'GOAL_CONTRIBUTE', payload: { id, amount } }); }

  return (
    <>
      <Topbar
        rightSlot={<h1 className="text-lg font-semibold">Goals</h1>}
        onQuickAdd={() => setAddOpen(true)}
      />
      <div className="px-4 md:px-6 pb-8">
        {state.goals.length === 0 ? (
          <EmptyState
            icon={Target}
            title="No goals yet"
            description="Create a savings goal to start working toward it."
            action={<Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" /> Add goal</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.goals.map(g => (
              <GoalCard
                key={g.id}
                goal={g}
                onContribute={contribute}
                onEdit={() => setEditing(g)}
                onDelete={() => setConfirmDel(g)}
              />
            ))}
          </div>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add goal">
        <GoalForm onSubmit={add} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit goal">
        {editing && <GoalForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete goal?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">Past contributions remain in your transaction history.</p>
      </Modal>
    </>
  );
}
