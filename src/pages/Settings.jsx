import { useRef, useState } from 'react';
import { Sun, Moon, Download, Upload, Trash2 } from 'lucide-react';
import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Toggle from '../components/ui/Toggle';
import Modal from '../components/ui/Modal';
import AccountPanel from '../components/auth/AccountPanel';
import { useBudget } from '../context/BudgetContext';
import { useTheme } from '../hooks/useTheme';
import { seedState } from '../lib/seed';

export default function Settings() {
  const { state, dispatch } = useBudget();
  const { theme, toggleTheme } = useTheme();
  const fileRef = useRef(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [importError, setImportError] = useState('');

  function exportJson() {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `budget-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.transactions)) {
          throw new Error('Invalid backup file');
        }
        dispatch({ type: 'STATE_REPLACE', payload: parsed });
        setImportError('');
      } catch (err) {
        setImportError(err.message || 'Could not import file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function resetAll() {
    dispatch({ type: 'STATE_REPLACE', payload: seedState() });
    setResetOpen(false);
  }

  return (
    <>
      <Topbar rightSlot={<h1 className="text-lg font-semibold">Settings</h1>} />
      <div className="px-4 md:px-6 pb-8 space-y-4 max-w-2xl">
        <AccountPanel />

        <GlassCard>
          <h3 className="font-semibold mb-3">Appearance</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <div>
                <div className="text-sm font-medium">Dark mode</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Switch between light and dark theme.</div>
              </div>
            </div>
            <Toggle checked={theme === 'dark'} onChange={toggleTheme} label="Toggle dark mode" />
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3">Data</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-sm font-medium">Export</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Download a JSON backup of all your data.</div>
              </div>
              <Button variant="secondary" onClick={exportJson}><Download className="w-4 h-4" /> Export JSON</Button>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-sm font-medium">Import</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Replace current data with a previous backup.</div>
                {importError && <div className="text-xs text-red-500 mt-1">{importError}</div>}
              </div>
              <>
                <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={onFile} />
                <Button variant="secondary" onClick={() => fileRef.current?.click()}>
                  <Upload className="w-4 h-4" /> Import JSON
                </Button>
              </>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-sm font-medium text-red-600">Reset all data</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Permanently delete transactions, budgets, goals, recurring.</div>
              </div>
              <Button variant="danger" onClick={() => setResetOpen(true)}><Trash2 className="w-4 h-4" /> Reset</Button>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-2">Summary</h3>
          <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Transactions: {state.transactions.length}</li>
            <li>Categories: {state.categories.length}</li>
            <li>Budgets: {state.budgets.length}</li>
            <li>Goals: {state.goals.length}</li>
            <li>Recurring: {state.recurring.length}</li>
          </ul>
        </GlassCard>
      </div>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset all data?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setResetOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={resetAll}>Reset</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This deletes all transactions, budgets, goals, and recurring items, and reseeds default categories.
          This cannot be undone.
        </p>
      </Modal>
    </>
  );
}
