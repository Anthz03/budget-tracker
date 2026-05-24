// Route guard. Wrap protected route trees with this.
// - status 'loading': show a tiny spinner while we validate the stored token.
// - status 'anonymous': redirect to /login and remember where they were heading.
// - status 'authenticated': render the children (via <Outlet />).

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function RequireAuth() {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin" /> Checking session…
        </div>
      </div>
    );
  }

  if (status !== 'authenticated') {
    // `from` lets us send the user back where they were trying to go after login.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
