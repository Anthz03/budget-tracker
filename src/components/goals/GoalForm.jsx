import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const ICONS = ['Target', 'PiggyBank', 'Plane', 'Home', 'Car', 'GraduationCap', 'Gift', 'Smartphone'];

export default function GoalForm({ initial, onSubmit, onCancel }) {
  const [name, setName] = useState(initial?.name || '');
  const [target, setTarget] = useState(initial?.target ?? '');
  const [deadline, setDeadline] = useState(initial?.deadline || '');
  const [icon, setIcon] = useState(initial?.icon || 'Target');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Name is required');
    const t = Number(target);
    if (!(t > 0)) return setError('Target must be greater than 0');
    setError('');
    onSubmit({ name: name.trim(), target: t, deadline: deadline || null, icon });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Input label="Goal name" value={name} onChange={e => setName(e.target.value)} autoFocus placeholder="e.g. Japan trip" />
      <Input label="Target amount (₱)" type="number" step="0.01" min="0" value={target} onChange={e => setTarget(e.target.value)} />
      <Input label="Deadline (optional)" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
      <Select label="Icon" value={icon} onChange={e => setIcon(e.target.value)}
        options={ICONS.map(i => ({ value: i, label: i }))} />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">{initial ? 'Save' : 'Add'}</Button>
      </div>
    </form>
  );
}
