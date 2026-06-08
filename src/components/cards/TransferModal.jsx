import { useState } from 'react';
import Modal from '../ui/Modal';
import Select from '../ui/Select';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAccounts } from '../../hooks/useAccounts';
import { formatPHP, todayISO } from '../../lib/format';

export default function TransferModal({ open, onClose }) {
  const { accounts, addTransfer, balanceFor } = useAccounts();

  const [fromId, setFromId] = useState('');
  const [toId,   setToId]   = useState('');
  const [amount, setAmount] = useState('');
  const [date,   setDate]   = useState(todayISO());
  const [note,   setNote]   = useState('');
  const [errors, setErrors] = useState({});

  const fromOptions = [
    { value: '', label: 'Select source account' },
    ...accounts.map(a => ({ value: a.id, label: a.name })),
  ];

  const toOptions = [
    { value: '', label: 'Select destination account' },
    ...accounts.filter(a => a.id !== fromId).map(a => ({ value: a.id, label: a.name })),
  ];

  const fromBalance = fromId ? balanceFor(fromId) : null;

  function reset() {
    setFromId(''); setToId(''); setAmount('');
    setDate(todayISO()); setNote(''); setErrors({});
  }

  function handleClose() { reset(); onClose(); }

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!fromId) errs.fromId = 'Select a source account';
    if (!toId)   errs.toId   = 'Select a destination account';
    const amt = Number(amount);
    if (!(amt > 0)) errs.amount = 'Amount must be greater than 0';
    if (fromId && amt > 0 && amt > balanceFor(fromId)) {
      errs.amount = `Insufficient balance (${formatPHP(balanceFor(fromId))} available)`;
    }
    if (!date) errs.date = 'Pick a date';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    addTransfer({
      fromAccountId: fromId,
      toAccountId:   toId,
      accountId:     null,
      categoryId:    null,
      amount:        amt,
      date,
      note:          note.trim(),
    });
    handleClose();
  }

  return (
    <Modal open={open} onClose={handleClose} title="Transfer Between Accounts">
      <form onSubmit={submit} className="space-y-3">
        <div>
          <Select
            label="From"
            value={fromId}
            onChange={e => { setFromId(e.target.value); setToId(''); }}
            options={fromOptions}
          />
          {errors.fromId && <span className="text-xs text-red-500">{errors.fromId}</span>}
          {fromBalance !== null && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Available: {formatPHP(fromBalance)}
            </p>
          )}
        </div>

        <div>
          <Select
            label="To"
            value={toId}
            onChange={e => setToId(e.target.value)}
            options={toOptions}
          />
          {errors.toId && <span className="text-xs text-red-500">{errors.toId}</span>}
        </div>

        <Input
          label="Amount (₱)"
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          error={errors.amount}
        />

        <Input
          label="Date"
          type="date"
          value={date}
          max={todayISO()}
          onChange={e => setDate(e.target.value)}
          error={errors.date}
        />

        <Input
          label="Note (optional)"
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="e.g. Allowance transfer"
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={handleClose}>Cancel</Button>
          <Button type="submit">Transfer</Button>
        </div>
      </form>
    </Modal>
  );
}
