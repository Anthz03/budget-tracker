import { useState, useMemo } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import PaymentSelector from '../cards/PaymentSelector';
import { useBudget } from '../../context/BudgetContext';
import { todayISO } from '../../lib/format';

export default function TransactionForm({ initial, onSubmit, onCancel, onTransferMode }) {
  const { state } = useBudget();
  const [type,          setType]          = useState(initial?.type === 'transfer' ? 'expense' : (initial?.type || 'expense'));
  const [amount,        setAmount]        = useState(initial?.amount ?? '');
  const [categoryIdRaw, setCategoryId]    = useState(initial?.categoryId || '');
  const [date,          setDate]          = useState(initial?.date || todayISO());
  const [note,          setNote]          = useState(initial?.note || '');
  const [accountId,     setAccountId]     = useState(initial?.accountId || '');
  const [errors,        setErrors]        = useState({});

  const categories = useMemo(
    () => state.categories.filter(c => c.type === type),
    [state.categories, type]
  );

  // Auto-select the first category when type changes and previous selection is invalid
  const categoryId = useMemo(
    () => categories.find(c => c.id === categoryIdRaw) ? categoryIdRaw : (categories[0]?.id || ''),
    [categories, categoryIdRaw]
  );

  function submit(e) {
    e.preventDefault();
    const errs = {};
    const amt = Number(amount);
    if (!(amt > 0))  errs.amount     = 'Amount must be greater than 0';
    if (!categoryId) errs.categoryId = 'Pick a category';
    if (!date)       errs.date       = 'Pick a date';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({ type, amount: amt, categoryId, date, note: note.trim(), accountId: accountId || null });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className={`grid gap-2 ${onTransferMode ? 'grid-cols-3' : 'grid-cols-2'}`}>
        <Button
          type="button"
          variant={type === 'expense' ? 'primary' : 'secondary'}
          onClick={() => setType('expense')}
        >
          Expense
        </Button>
        <Button
          type="button"
          variant={type === 'income' ? 'primary' : 'secondary'}
          onClick={() => setType('income')}
        >
          Income
        </Button>
        {onTransferMode && (
          <Button type="button" variant="secondary" onClick={onTransferMode}>
            Transfer
          </Button>
        )}
      </div>

      <Input
        label="Amount (₱)"
        type="number"
        step="0.01"
        min="0.01"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        error={errors.amount}
        autoFocus
      />

      <Select
        label="Category"
        value={categoryId}
        onChange={e => setCategoryId(e.target.value)}
        options={categories.map(c => ({ value: c.id, label: c.name }))}
      />
      {errors.categoryId && <span className="text-xs text-red-500">{errors.categoryId}</span>}

      <PaymentSelector value={accountId} onChange={e => setAccountId(e.target.value)} />

      <Input
        label="Date"
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        error={errors.date}
      />

      <Input
        label="Note (optional)"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="e.g. Lunch with team"
      />

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
