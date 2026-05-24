// Login page — entry point when no valid token exists.
// On success, routes to wherever the user originally tried to go (via location.state.from),
// or to / (Dashboard) if they came directly to /login.

import { useState } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { LogIn, Loader2 } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const { login, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // If they're already logged in, don't bother showing the form.
  if (status === 'authenticated') {
    return <Navigate to={redirectTo} replace />;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    const result = await login({ email, password });
    setSubmitting(false);
    if (result.ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setFormError(result.error);
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue to your budget tracker."
      footer={<>Don&apos;t have an account? <Link to="/register" className="text-brand-600 hover:underline font-medium">Create one</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
          autoComplete="current-password"
          required
        />

        {formError && (
          <div className="text-xs text-red-500" role="alert">{formError}</div>
        )}

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Logging in…</>
            : <><LogIn className="w-4 h-4" /> Log in</>
          }
        </Button>
      </form>
    </AuthLayout>
  );
}
