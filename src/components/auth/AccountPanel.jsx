// Account card for the Settings page.
// Login/register live on their own pages now, so this only renders for
// authenticated users. RequireAuth ensures status === 'authenticated' here,
// but we still defend against the brief 'loading' window during rehydrate.

import { LogOut, User as UserIcon, Loader2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';

export default function AccountPanel() {
  const { user, status, logout } = useAuth();

  return (
    <GlassCard>
      <h3 className="font-semibold mb-3">Account</h3>
      {status !== 'authenticated' || !user ? (
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading…
        </div>
      ) : (
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-500/20 grid place-items-center text-brand-700 dark:text-brand-200">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-medium">{user.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
            </div>
          </div>
          <Button variant="secondary" onClick={logout}>
            <LogOut className="w-4 h-4" /> Log out
          </Button>
        </div>
      )}
    </GlassCard>
  );
}
