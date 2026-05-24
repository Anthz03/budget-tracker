// Register page. On success the AuthProvider auto-logs the user in,
// so we navigate straight to the dashboard.

import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { UserPlus, Loader2 } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const { register, status } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  if (status === 'authenticated') {
    return <Navigate to="/" replace />;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    const result = await register({ name, email, password });
    setSubmitting(false);
    if (result.ok) {
      navigate('/', { replace: true });
    } else {
      setFormError(result.error);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Track spending, set budgets, and reach goals."
      footer={<>Already have an account? <Link to="/login" className="text-brand-600 hover:underline font-medium">Log in</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          required
        />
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
          placeholder="At least 6 characters"
          autoComplete="new-password"
          minLength={6}
          required
        />

        {formError && (
          <div className="text-xs text-red-500" role="alert">{formError}</div>
        )}

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating account…</>
            : <><UserPlus className="w-4 h-4" /> Create account</>
          }
        </Button>
      </form>
    </AuthLayout>
  );
}
