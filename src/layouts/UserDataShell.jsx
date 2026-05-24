// Mounts the budget data store scoped to the currently logged-in user.
// `key={user.id}` forces a full remount when the user changes, so two accounts
// signed in on the same browser never see each other's data.

import { Outlet } from 'react-router-dom';
import { BudgetProvider } from '../context/BudgetContext';
import { useAuth } from '../hooks/useAuth';

export default function UserDataShell() {
  const { user } = useAuth();
  // RequireAuth guarantees `user` is present by this point, but be defensive.
  if (!user) return null;
  return (
    <BudgetProvider key={user.id} userId={user.id}>
      <Outlet />
    </BudgetProvider>
  );
}
