import Select from '../ui/Select';
import { useAccounts } from '../../hooks/useAccounts';

export default function PaymentSelector({ value, onChange }) {
  const { accounts } = useAccounts();
  if (!accounts.length) return null;

  const options = [
    { value: '', label: 'None (untracked)' },
    ...accounts.map(a => ({
      value: a.id,
      label: a.bankName ? `${a.name} · ${a.bankName}` : a.name,
    })),
  ];

  return (
    <Select
      label="Paid using (optional)"
      value={value}
      onChange={onChange}
      options={options}
    />
  );
}
