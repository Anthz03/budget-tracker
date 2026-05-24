import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './layouts/AppShell';
import UserDataShell from './layouts/UserDataShell';
import RequireAuth from './components/auth/RequireAuth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Recurring from './pages/Recurring';
import Settings from './pages/Settings';
import Cards from './pages/Cards';

export default function App() {
  return (
    <Routes>
      {/* Public routes — accessible without a token. */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes.
          RequireAuth   → guards: redirects to /login when not logged in.
          UserDataShell → loads per-user budget data (remounts when user changes).
          AppShell      → sidebar + bottom tabs + page outlet. */}
      <Route element={<RequireAuth />}>
        <Route element={<UserDataShell />}>
          <Route element={<AppShell />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/budgets" element={<Budgets />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/recurring" element={<Recurring />} />
            <Route path="/cards" element={<Cards />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>
      </Route>

      {/* Anything else → send to dashboard (RequireAuth will redirect to /login if needed). */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
