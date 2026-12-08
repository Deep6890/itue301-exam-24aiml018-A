import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogIn, Mail, Stethoscope } from 'lucide-react';
import { Button, Card, ErrorMessage, Input } from '../components/index.js';
import { authService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Public LoginPage at route '/' updating global AuthContext on success.
 */
export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await authService.login({
        email: trimmedEmail,
        password,
      });
      login(response);

      const resolvedRole =
        response?.role ?? response?.user?.role ?? response?.data?.role ?? null;
      navigate(resolvedRole === 'doctor' ? '/doctor' : '/book', {
        replace: true,
      });
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <Card padding="lg" className="w-full max-w-sm flex flex-col gap-5 anim-float-in">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Stethoscope className="ui-icon text-[var(--color-text-primary)]" aria-hidden="true" />
            <h1 className="m-0 ui-title">MediSlot</h1>
          </div>
          <p className="m-0 ui-caption">Sign in to manage clinic appointments.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <Input
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            autoComplete="email"
            leadingIcon={Mail}
            required
            disabled={loading}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Enter password"
            autoComplete="current-password"
            leadingIcon={Lock}
            required
            disabled={loading}
          />

          {error && <ErrorMessage message={error} />}

          <Button
            type="submit"
            variant="primary"
            loading={loading}
            leadingIcon={LogIn}
            className="w-full mt-1"
          >
            Sign In
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default LoginPage;
