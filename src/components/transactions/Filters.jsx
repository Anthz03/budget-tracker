import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useBudget } from '../../context/BudgetContext';

export default function Filters() {
  const [params, setParams] = useSearchParams();
  const { state } = useBudget();
  const from = params.get('from') || '';
  const to = params.get('to') || '';
  const type = params.get('type') || 'all';
  const categoryId = params.get('category') || '';
  const search = params.get('q') || '';

  function set(key, value) {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  }
  function clear() {
    setParams(new URLSearchParams(), { replace: true });
  }

  return (
    <div className="glass p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      <Input label="From" type="date" value={from} onChange={e => set('from', e.target.value)} />
      <Input label="To"   type="date" value={to}   onChange={e => set('to', e.target.value)} />
      <Select label="Type" value={type} onChange={e => set('type', e.target.value)} options={[
        { value: 'all', label: 'All' },
        { value: 'income', label: 'Income' },
        { value: 'expense', label: 'Expense' },
        { value: 'transfer', label: 'Transfer' },
      ]} />
      <Select label="Category" value={categoryId} onChange={e => set('category', e.target.value)}
        options={[{ value: '', label: 'All categories' }, ...state.categories.map(c => ({ value: c.id, label: c.name }))]} />
      <label className="block space-y-1">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Search</span>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
          <input
            className="w-full rounded-xl border border-brand-100 bg-white/80 pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:bg-slate-800/60 dark:border-brand-500/20 dark:text-slate-100"
            placeholder="Note contains…"
            value={search}
            onChange={e => set('q', e.target.value)}
          />
        </div>
      </label>
      <div className="sm:col-span-2 lg:col-span-5 flex justify-end">
        <Button variant="ghost" size="sm" onClick={clear}>Clear filters</Button>
      </div>
    </div>
  );
}
