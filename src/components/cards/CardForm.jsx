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

const THEMES_CONFIG = [
  { key: 'midnight',      label: 'Midnight',    gradient: 'linear-gradient(135deg, #1a1a2e, #0f3460)' },
  { key: 'royal-blue',   label: 'Royal Blue',  gradient: 'linear-gradient(135deg, #1e3a8a, #60a5fa)' },
  { key: 'purple-neon',  label: 'Purple Neon', gradient: 'linear-gradient(135deg, #2d1b69, #c026d3)' },
  { key: 'emerald-glass', label: 'Emerald',    gradient: 'linear-gradient(135deg, #064e3b, #10b981)' },
  { key: 'gold',          label: 'Gold',        gradient: 'linear-gradient(135deg, #78350f, #fbbf24)' },
  { key: 'frosted',       label: 'Frosted',     gradient: 'linear-gradient(135deg, #f8fafc, #e2e8f0)' },
  { key: 'rose-gold',    label: 'Rose Gold',   gradient: 'linear-gradient(135deg, #881337, #fda4af)' },
  { key: 'ocean',         label: 'Ocean',       gradient: 'linear-gradient(135deg, #0c4a6e, #22d3ee)' },
];

const ICON_OPTIONS = [
  { key: 'CreditCard', Icon: CreditCard },
  { key: 'Wallet',     Icon: Wallet },
  { key: 'Banknote',   Icon: Banknote },
  { key: 'Building2',  Icon: Building2 },
  { key: 'Smartphone', Icon: Smartphone },
];

const PATTERNS_CONFIG = [
  { key: 'none',      label: 'None' },
  { key: 'stripes',   label: 'Stripe' },
  { key: 'geometric', label: 'Geo' },
  { key: 'dots',      label: 'Dots' },
  { key: 'brush',     label: 'Brush' },
  { key: 'circuit',   label: 'Circuit' },
];

// Must stay in sync with PATTERNS_CONFIG — add an entry here for every new pattern key.
const SWATCH_OVERLAYS = {
  none: () => null,
  stripes: (isDark) => (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: isDark
          ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 2px, transparent 2px, transparent 10px)'
          : 'repeating-linear-gradient(45deg, rgba(30,41,59,0.12) 0px, rgba(30,41,59,0.12) 2px, transparent 2px, transparent 10px)',
      }}
    />
  ),
  geometric: (isDark) => (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: isDark
          ? [
              'repeating-linear-gradient(45deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 12px)',
              'repeating-linear-gradient(-45deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 12px)',
            ].join(', ')
          : [
              'repeating-linear-gradient(45deg, rgba(30,41,59,0.10) 0px, rgba(30,41,59,0.10) 1px, transparent 1px, transparent 12px)',
              'repeating-linear-gradient(-45deg, rgba(30,41,59,0.10) 0px, rgba(30,41,59,0.10) 1px, transparent 1px, transparent 12px)',
            ].join(', '),
      }}
    />
  ),
  dots: (isDark) => (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: isDark
          ? 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)'
          : 'radial-gradient(circle, rgba(30,41,59,0.22) 1px, transparent 1px)',
        backgroundSize: '8px 8px',
      }}
    />
  ),
  brush: (isDark) => (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 56 40"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: isDark ? 0.35 : 0.25 }}
    >
      <path d="M-2,10 Q14,5 28,11 Q42,17 58,9"  stroke={isDark ? 'white' : '#1e293b'} strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M-2,22 Q14,17 28,23 Q42,29 58,21" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M-2,34 Q14,29 28,35 Q42,41 58,33" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="5" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  circuit: (isDark) => (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 56 40"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: isDark ? 0.35 : 0.25 }}
    >
      <line x1="0"  y1="14" x2="20" y2="14" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="20" y1="14" x2="20" y2="26" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="20" y1="26" x2="40" y2="26" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="40" y1="26" x2="40" y2="14" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="40" y1="14" x2="56" y2="14" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <circle cx="20" cy="14" r="2" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="40" cy="14" r="2" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="20" cy="26" r="2" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="40" cy="26" r="2" fill={isDark ? 'white' : '#1e293b'}/>
    </svg>
  ),
};

export default function CardForm({ initial, onSubmit, onCancel }) {
  const [name,           setName]           = useState(initial?.name           || '');
  const [type,           setType]           = useState(initial?.type           || 'debit');
  const [bankName,       setBankName]       = useState(initial?.bankName       || '');
  const [color,          setColor]          = useState(initial?.color          || 'royal-blue');
  const [icon,           setIcon]           = useState(initial?.icon           || 'CreditCard');
  const [spendingLimit,  setSpendingLimit]  = useState(initial?.spendingLimit  ?? '');
  const [initialBalance, setInitialBalance] = useState(initial?.initialBalance ?? 0);
  const [notes,          setNotes]          = useState(initial?.notes          || '');
  const [pattern,        setPattern]        = useState(initial?.pattern        ?? 'none');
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
      pattern,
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
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Card Theme</span>
        <div className="grid grid-cols-4 gap-2">
          {THEMES_CONFIG.map(({ key, label, gradient }) => (
            <button
              key={key}
              type="button"
              onClick={() => setColor(key)}
              className={`relative h-12 rounded-xl overflow-hidden transition-all duration-200 ${
                color === key
                  ? 'ring-2 ring-brand-600 ring-offset-2 scale-105 shadow-lg'
                  : 'opacity-80 hover:opacity-100 hover:scale-[1.03]'
              }`}
              style={{ background: gradient }}
              title={label}
            >
              {color === key && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="w-2 h-2 rounded-full bg-white shadow" />
                </div>
              )}
              <div
                className="absolute bottom-0 inset-x-0 text-[9px] font-semibold text-center pb-0.5 pt-2"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                  color: key === 'frosted' ? '#1e293b' : 'white',
                }}
              >
                {label}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Card Pattern</span>
        <div className="flex flex-wrap gap-2">
          {(() => {
            const isSwatchDark = color !== 'frosted';
            const swatchGradient =
              THEMES_CONFIG.find(t => t.key === color)?.gradient ||
              'linear-gradient(135deg, #1e3a8a, #60a5fa)';
            return PATTERNS_CONFIG.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setPattern(key)}
                className={`relative w-14 h-10 rounded-xl overflow-hidden transition-all duration-200 ${
                  pattern === key
                    ? 'ring-2 ring-brand-600 ring-offset-2 scale-105 shadow-lg'
                    : 'opacity-75 hover:opacity-100 hover:scale-[1.03]'
                }`}
                style={{ background: swatchGradient }}
                title={label}
              >
                {SWATCH_OVERLAYS[key]?.(isSwatchDark)}
                <div
                  className="absolute bottom-0 inset-x-0 text-[8px] font-semibold text-center pb-0.5 pt-1.5 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)',
                    color: color === 'frosted' ? '#1e293b' : 'white',
                  }}
                >
                  {label}
                </div>
              </button>
            ));
          })()}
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
