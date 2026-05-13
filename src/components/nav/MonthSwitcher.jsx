import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMonth } from '../../lib/format';

export default function MonthSwitcher({ value, onChange }) {
  const date = new Date(value + '-01');
  function shift(delta) {
    const d = new Date(date);
    d.setMonth(d.getMonth() + delta);
    onChange(d.toISOString().slice(0, 7));
  }
  return (
    <div className="inline-flex items-center gap-1 glass px-2 py-1">
      <button className="p-1 rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700" onClick={() => shift(-1)} aria-label="Previous month">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-sm font-medium min-w-[120px] text-center">{formatMonth(value + '-01')}</span>
      <button className="p-1 rounded-lg hover:bg-brand-50 dark:hover:bg-slate-700" onClick={() => shift(1)} aria-label="Next month">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
