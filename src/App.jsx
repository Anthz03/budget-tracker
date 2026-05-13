import { useBudget } from './context/BudgetContext';

export default function App() {
  const { state } = useBudget();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass p-8 space-y-2">
        <h1 className="text-2xl font-bold text-brand-600">State loaded</h1>
        <p>Categories: {state.categories.length}</p>
        <p>Theme: {state.settings.theme}</p>
      </div>
    </div>
  );
}
