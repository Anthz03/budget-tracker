import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';
import { todayISO } from '../../lib/format';

export default function RecurringForm({ initial, onSubmit, onCancel }) {
  const { state } = useBudget();
  const expenseCats = state.categories.filter(c => c.type === 'expense');
  const [name, setName] = useState(initial?.name || '');
  const [amount, setAmount] = useState(initial?.amount ?? '');
  const [categoryId, setCategoryId] = useState(initial?.categoryId || expenseCats[0]?.id || '');
  const [frequency, setFrequency] = useState(initial?.frequency || 'monthly');
  const [nextDue, setNextDue] = useState(initial?.nextDue || todayISO());
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Name is required');
    const a = Number(amount);
    if (!(a > 0)) return setError('Amount must be greater than 0');
    if (!categoryId) return setError('Pick a category');
    if (!nextDue) return setError('Pick a next due date');
    setError('');
    onSubmit({ name: name.trim(), amount: a, categoryId, frequency, nextDue });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Input label="Name" value={name} onChange={e => setName(e.target.value)} autoFocus placeholder="e.g. Netflix" />
      <Input label="Amount (₱)" type="number" step="0.01" min="0" value={amount} onChange={e => setAmount(e.target.value)} />
      <Select label="Category" value={categoryId} onChange={e => setCategoryId(e.target.value)}
        options={expenseCats.map(c => ({ value: c.id, label: c.name }))} />
      <Select label="Frequency" value={frequency} onChange={e => setFrequency(e.target.value)} options={[
        { value: 'monthly', label: 'Monthly' },
        { value: 'weekly', label: 'Weekly' },
      ]} />
      <Input label="Next due" type="date" value={nextDue} onChange={e => setNextDue(e.target.value)} />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
