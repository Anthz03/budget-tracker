import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatPHPShort, formatPHP } from '../../lib/format';

export default function IncomeExpenseBar({ data }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
          <XAxis dataKey="label" stroke="#64748b" tick={{ fontSize: 12 }} />
          <YAxis stroke="#64748b" tick={{ fontSize: 12 }} tickFormatter={formatPHPShort} />
          <Tooltip
            formatter={(v) => formatPHP(v)}
            contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #DBEAFE', borderRadius: 12 }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="income"  name="Income"  fill="#60A5FA" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill="#2563EB" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
