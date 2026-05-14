import { AnimatePresence } from 'framer-motion';
import { Inbox } from 'lucide-react';
import TransactionRow from './TransactionRow';
import EmptyState from '../ui/EmptyState';

export default function TransactionList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return <EmptyState icon={Inbox} title="No transactions" description="Add your first transaction to start tracking." />;
  }
  return (
    <div className="flex flex-col">
      <AnimatePresence initial={false}>
        {items.map(tx => (
          <TransactionRow key={tx.id} tx={tx} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </div>
  );
}
