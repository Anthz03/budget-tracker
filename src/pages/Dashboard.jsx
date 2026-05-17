import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, ArrowDownLeft, ArrowUpRight, PiggyBank, ArrowRight } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Modal from '../components/ui/Modal';
import ProgressBar from '../components/ui/ProgressBar';
import ProgressRing from '../components/ui/ProgressRing';
import MonthSwitcher from '../components/nav/MonthSwitcher';
import SpendingDonut from '../components/charts/SpendingDonut';
import IncomeExpenseBar from '../components/charts/IncomeExpenseBar';
import TransactionForm from '../components/transactions/TransactionForm';
import TransferModal from '../components/cards/TransferModal';
import AccountSummary from '../components/cards/AccountSummary';
import { useBudget } from '../context/BudgetContext';
import { useMonthlySummary, useLastSixMonths } from '../hooks/useMonthlySummary';
import { formatPHP, monthKey } from '../lib/format';

export default function Dashboard() {
  const { state, dispatch } = useBudget();
  const [month, setMonth] = useState(monthKey(new Date().toISOString()));
  const [addOpen, setAddOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const summary = useMonthlySummary(month);
  const sixMonths = useLastSixMonths();

  const donutData = useMemo(() => {
    return Object.entries(summary.expenseByCategory)
      .map(([catId, value]) => {
        const cat = state.categories.find(c => c.id === catId);
        return { name: cat?.name || 'Unknown', value };
      })
      .sort((a, b) => b.value - a.value);
  }, [summary.expenseByCategory, state.categories]);

  const recent = state.transactions.slice(0, 5);
  const topBudgets = useMemo(() => {
    return state.budgets
      .map(b => ({
        ...b,
        spent: summary.expenseByCategory[b.categoryId] || 0,
        category: state.categories.find(c => c.id === b.categoryId),
      }))
      .sort((a, b) => (b.spent / b.monthlyLimit) - (a.spent / a.monthlyLimit))
      .slice(0, 3);
  }, [state.budgets, state.categories, summary.expenseByCategory]);

  function addTx(payload) {
    dispatch({ type: 'TRANSACTION_ADD', payload });
    setAddOpen(false);
  }

  return (
    <>
      <Topbar
        onQuickAdd={() => setAddOpen(true)}
        rightSlot={
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <MonthSwitcher value={month} onChange={setMonth} />
          </div>
        }
      />
      <div className="px-4 md:px-6 pb-8 space-y-4">
        <AccountSummary />
        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Kpi icon={Wallet}        tone="brand"   label="Balance"      value={formatPHP(summary.balance)} />
          <Kpi icon={ArrowDownLeft} tone="emerald" label="Income"       value={formatPHP(summary.income)} />
          <Kpi icon={ArrowUpRight}  tone="rose"    label="Expenses"     value={formatPHP(summary.expense)} />
          <Kpi icon={PiggyBank}     tone="brand"   label="Savings rate" value={`${Math.round(summary.savingsRate)}%`} />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Spending by category</h3>
            </div>
            <SpendingDonut data={donutData} />
          </GlassCard>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Last 6 months</h3>
            </div>
            <IncomeExpenseBar data={sixMonths} />
          </GlassCard>
        </div>

        {/* Recent + budgets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Recent transactions</h3>
              <Link to="/transactions" className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {recent.length === 0
              ? <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">No transactions yet</p>
              : <ul className="divide-y divide-brand-100 dark:divide-slate-700/60">
                  {recent.map(t => {
                    const isTransfer = t.type === 'transfer';
                    const cat = state.categories.find(c => c.id === t.categoryId);
                    const label = isTransfer ? (t.note || 'Transfer') : (t.note || cat?.name);
                    const sign  = isTransfer ? '⇄' : t.type === 'income' ? '+' : '-';
                    const color = isTransfer
                      ? 'text-slate-500 dark:text-slate-400'
                      : t.type === 'income'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : '';
                    return (
                      <li key={t.id} className="flex items-center justify-between py-2">
                        <span className="text-sm truncate">{label}</span>
                        <span className={`text-sm font-medium ${color}`}>
                          {sign} {formatPHP(t.amount)}
                        </span>
                      </li>
                    );
                  })}
                </ul>}
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Budget progress</h3>
              <Link to="/budgets" className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {topBudgets.length === 0
              ? <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">No budgets set</p>
              : <div className="space-y-3">
                  {topBudgets.map(b => (
                    <div key={b.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>{b.category?.name}</span>
                        <span className="text-slate-500 dark:text-slate-400">{formatPHP(b.spent)} / {formatPHP(b.monthlyLimit)}</span>
                      </div>
                      <ProgressBar value={b.spent} max={b.monthlyLimit} />
                    </div>
                  ))}
                </div>}
          </GlassCard>
        </div>

        {/* Goals strip */}
        {state.goals.length > 0 && (
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Goals</h3>
              <Link to="/goals" className="text-xs text-brand-600 dark:text-brand-300 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-1">
              {state.goals.map(g => (
                <div key={g.id} className="shrink-0 w-40 flex flex-col items-center gap-2">
                  <ProgressRing value={g.saved} max={g.target} size={72} stroke={8} />
                  <div className="text-center">
                    <div className="text-sm font-medium truncate w-40">{g.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{formatPHP(g.saved)} / {formatPHP(g.target)}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        )}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add transaction">
        <TransactionForm
          onSubmit={addTx}
          onCancel={() => setAddOpen(false)}
          onTransferMode={() => { setAddOpen(false); setTransferOpen(true); }}
        />
      </Modal>
      <TransferModal open={transferOpen} onClose={() => setTransferOpen(false)} />
    </>
  );
}

const TONES = {
  brand:   'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
  rose:    'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
};

function Kpi({ icon: Icon, tone, label, value }) {
  return (
    <GlassCard className="!p-4 flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${TONES[tone]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
        <div className="text-lg font-bold truncate">{value}</div>
      </div>
    </GlassCard>
  );
}
