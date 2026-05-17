import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Filters from '../components/transactions/Filters';
import TransactionForm from '../components/transactions/TransactionForm';
import TransactionList from '../components/transactions/TransactionList';
import TransferModal from '../components/cards/TransferModal';
import { useFilteredTransactions } from '../hooks/useFilteredTransactions';
import { useBudget } from '../context/BudgetContext';

export default function Transactions() {
  const { dispatch } = useBudget();
  const [params] = useSearchParams();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [transferOpen, setTransferOpen] = useState(false);

  const items = useFilteredTransactions({
    from: params.get('from') || '',
    to: params.get('to') || '',
    categoryIds: params.get('category') ? [params.get('category')] : [],
    type: params.get('type') || 'all',
    search: params.get('q') || '',
  });

  function add(payload) {
    dispatch({ type: 'TRANSACTION_ADD', payload });
    setAddOpen(false);
  }
  function update(payload) {
    dispatch({ type: 'TRANSACTION_UPDATE', payload: { id: editing.id, patch: payload } });
    setEditing(null);
  }
  function remove() {
    dispatch({ type: 'TRANSACTION_DELETE', payload: { id: confirmDel.id } });
    setConfirmDel(null);
  }

  return (
    <>
      <Topbar onQuickAdd={() => setAddOpen(true)} rightSlot={<h1 className="text-lg font-semibold">Transactions</h1>} />
      <div className="px-4 md:px-6 pb-8 space-y-4">
        <Filters />
        <GlassCard className="!p-2">
          <TransactionList
            items={items}
            onEdit={setEditing}
            onDelete={setConfirmDel}
          />
        </GlassCard>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add transaction">
        <TransactionForm
          onSubmit={add}
          onCancel={() => setAddOpen(false)}
          onTransferMode={() => { setAddOpen(false); setTransferOpen(true); }}
        />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit transaction">
        {editing && <TransactionForm initial={editing} onSubmit={update} onCancel={() => setEditing(null)} />}
      </Modal>

      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title="Delete transaction?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>Cancel</Button>
            <Button variant="danger" onClick={remove}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">This action cannot be undone.</p>
      </Modal>
      <TransferModal open={transferOpen} onClose={() => setTransferOpen(false)} />
    </>
  );
}
