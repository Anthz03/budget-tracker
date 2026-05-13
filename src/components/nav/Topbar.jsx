import { Sun, Moon, Plus } from 'lucide-react';
import Button from '../ui/Button';
import { useTheme } from '../../hooks/useTheme';

export default function Topbar({ rightSlot, onQuickAdd }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="flex items-center justify-between gap-3 px-4 md:px-6 py-4">
      <div className="flex items-center gap-3">
        {rightSlot}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        {onQuickAdd && (
          <Button onClick={onQuickAdd} size="sm">
            <Plus className="w-4 h-4" /> Add
          </Button>
        )}
      </div>
    </header>
  );
}
