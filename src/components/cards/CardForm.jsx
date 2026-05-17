import { useState } from 'react';
import { CreditCard, Wallet, Banknote, Building2, Smartphone } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const CARD_TYPES = [
  { value: 'debit',   label: 'Debit Card' },
  { value: 'credit',  label: 'Credit Card' },
  { value: 'cash',    label: 'Cash Wallet' },
  { value: 'bank',    label: 'Bank Account' },
  { value: 'ewallet', label: 'E-Wallet (GCash, Maya, PayPal…)' },
];

const COLORS = [
  { key: 'brand-300',   bg: 'bg-brand-300' },
  { key: 'brand-400',   bg: 'bg-brand-400' },
  { key: 'brand-500',   bg: 'bg-brand-500' },
  { key: 'brand-600',   bg: 'bg-brand-600' },
  { key: 'brand-700',   bg: 'bg-brand-700' },
  { key: 'emerald-500', bg: 'bg-emerald-500' },
  { key: 'rose-500',    bg: 'bg-rose-500' },
  { key: 'amber-500',   bg: 'bg-amber-500' },
];

const ICON_OPTIONS = [
  { key: 'CreditCard', Icon: CreditCard },
  { key: 'Wallet',     Icon: Wallet },
  { key: 'Banknote',   Icon: Banknote },
  { key: 'Building2',  Icon: Building2 },
  { key: 'Smartphone', Icon: Smartphone },
];

export default function CardForm({ initial, onSubmit, onCancel }) {
  const [name,           setName]           = useState(initial?.name           || '');
  const [type,           setType]           = useState(initial?.type           || 'debit');
  const [bankName,       setBankName]       = useState(initial?.bankName       || '');
  const [color,          setColor]          = useState(initial?.color          || 'brand-500');
  const [icon,           setIcon]           = useState(initial?.icon           || 'CreditCard');
  const [spendingLimit,  setSpendingLimit]  = useState(initial?.spendingLimit  ?? '');
  const [initialBalance, setInitialBalance] = useState(initial?.initialBalance ?? 0);
  const [notes,          setNotes]          = useState(initial?.notes          || '');
  const [errors,         setErrors]         = useState({});

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!name.trim())                 errs.name           = 'Name is required';
    else if (name.trim().length > 40) errs.name           = 'Max 40 characters';
    const bal = Number(initialBalance);
    if (!isFinite(bal) || isNaN(bal) || bal < 0) errs.initialBalance = 'Must be 0 or more';
    if (spendingLimit !== '' && (!isFinite(Number(spendingLimit)) || isNaN(Number(spendingLimit)) || Number(spendingLimit) <= 0)) {
      errs.spendingLimit = 'Must be greater than 0';
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    onSubmit({
      name:           name.trim(),
      type,
      bankName:       bankName.trim() || undefined,
      color,
      icon,
      spendingLimit:  spendingLimit !== '' ? Number(spendingLimit) : undefined,
      initialBalance: bal,
      notes:          notes.trim() || undefined,
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Input
        label="Account Name"
        value={name}
        onChange={e => setName(e.target.value)}
        error={errors.name}
        autoFocus
        placeholder="e.g. BPI Debit, GCash"
      />

      <Select
        label="Type"
        value={type}
        onChange={e => setType(e.target.value)}
        options={CARD_TYPES}
      />

      <Input
        label="Bank / Provider (optional)"
        value={bankName}
        onChange={e => setBankName(e.target.value)}
        placeholder="e.g. BPI, UnionBank, GCash"
      />

      <Input
        label="Initial Balance (₱)"
        type="number"
        min="0"
        step="0.01"
        value={initialBalance}
        onChange={e => setInitialBalance(e.target.value)}
        error={errors.initialBalance}
      />

      <Input
        label="Monthly Spending Limit (₱, optional)"
        type="number"
        min="0.01"
        step="0.01"
        value={spendingLimit}
        onChange={e => setSpendingLimit(e.target.value)}
        error={errors.spendingLimit}
        placeholder="Leave blank for no limit"
      />

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Color</span>
        <div className="flex gap-2 flex-wrap">
          {COLORS.map(({ key, bg }) => (
            <button
              key={key}
              type="button"
              onClick={() => setColor(key)}
              className={`w-7 h-7 rounded-full ${bg} transition-transform ${
                color === key ? 'ring-2 ring-offset-2 ring-brand-600 scale-110' : 'hover:scale-105'
              }`}
            />
          ))}
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Icon</span>
        <div className="flex gap-2">
          {ICON_OPTIONS.map(({ key, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setIcon(key)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                icon === key
                  ? 'border-brand-600 bg-brand-50 dark:bg-brand-500/20 text-brand-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-brand-300'
              }`}
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Notes (optional)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder="Any notes about this account"
      />

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        )}
        <Button type="submit">{initial ? 'Save Changes' : 'Add Account'}</Button>
      </div>
    </form>
  );
}
