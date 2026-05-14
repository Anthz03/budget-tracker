import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatPHP } from '../../lib/format';

const PALETTE = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#1D4ED8', '#1E40AF', '#BFDBFE', '#475569'];

export default function SpendingDonut({ data }) {
  if (!data || data.length === 0) {
    return <div className="text-sm text-slate-500 dark:text-slate-400 text-center py-12">No expenses this month yet</div>;
  }
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="relative h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="85%" paddingAngle={2}>
            {data.map((entry, i) => <Cell key={entry.name} fill={PALETTE[i % PALETTE.length]} />)}
          </Pie>
          <Tooltip
            formatter={(v) => formatPHP(v)}
            contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #DBEAFE', borderRadius: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-xs text-slate-500 dark:text-slate-400">Total</div>
        <div className="text-xl font-bold">{formatPHP(total)}</div>
      </div>
    </div>
  );
}
