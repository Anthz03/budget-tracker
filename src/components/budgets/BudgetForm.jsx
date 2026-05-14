import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';

export default function BudgetForm({ initial, onSubmit, onCancel }) {
  const { state } = useBudget();
  const expenseCats = state.categories.filter(c => c.type === 'expense');
  const usedIds = new Set(state.budgets.map(b => b.categoryId));
  const available = initial
    ? expenseCats
    : expenseCats.filter(c => !usedIds.has(c.id));

  const [categoryId, setCategoryId] = useState(initial?.categoryId || available[0]?.id || '');
  const [monthlyLimit, setMonthlyLimit] = useState(initial?.monthlyLimit ?? '');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    const limit = Number(monthlyLimit);
    if (!categoryId) return setError('Pick a category');
    if (!(limit > 0)) return setError('Limit must be greater than 0');
    setError('');
    onSubmit({ categoryId, monthlyLimit: limit });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Select label="Category" value={categoryId} onChange={e => setCategoryId(e.target.value)}
        options={available.map(c => ({ value: c.id, label: c.name }))}
        disabled={!!initial} />
      <Input label="Monthly limit (₱)" type="number" step="0.01" min="0"
        value={monthlyLimit} onChange={e => setMonthlyLimit(e.target.value)} autoFocus />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
