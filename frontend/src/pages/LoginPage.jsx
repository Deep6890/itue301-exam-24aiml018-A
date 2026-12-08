import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck2,
  Clock,
  Lock,
  LogIn,
  Mail,
  Phone,
  Quote,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  User,
  UserPlus,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Divider,
  ErrorMessage,
  IconButton,
  Input,
} from '../components/index.js';
import { authService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';

const LOGIN_MODE_STORAGE_KEY = 'medislot_login_mode';

const HEALTHCARE_QUOTES = [
  {
    text: 'Wherever the art of medicine is loved, there is also a love of humanity.',
    author: 'Hippocrates',
  },
  {
    text: 'The good physician treats the disease; the great physician treats the patient who has the disease.',
    author: 'William Osler',
  },
  {
    text: 'Care begins the moment a patient feels heard, respected, and unhurried.',
    author: 'Clinical Care Principle',
  },
  {
    text: 'Timely access to care turns uncertainty into reassurance.',
    author: 'MediSlot Care Standard',
  },
];

function readSavedLoginMode() {
  try {
    const saved = window.localStorage.getItem(LOGIN_MODE_STORAGE_KEY);
    return saved === 'doctor' ? 'doctor' : 'patient';
  } catch {
    return 'patient';
  }
}

/**
 * Public LoginPage at route '/' supporting Patient Sign In, Doctor Sign In,
 * and Patient Account Creation with strict backend-role verification.
 */
export function LoginPage() {
  const navigate = useNavigate();
  const { login, logout } = useAuth();

  const [signInRole, setSignInRole] = useState(() => readSavedLoginMode());
  const [authAction, setAuthAction] = useState('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOGIN_MODE_STORAGE_KEY, signInRole);
    } catch {
      // Ignore storage errors
    }
  }, [signInRole]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % HEALTHCARE_QUOTES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const isDoctorMode = signInRole === 'doctor';
  const isRegister = !isDoctorMode && authAction === 'register';
  const activeQuote = HEALTHCARE_QUOTES[quoteIndex];

  const handleRoleSwitch = (nextRole) => {
    if (loading || signInRole === nextRole) return;
    setSignInRole(nextRole);
    if (nextRole === 'doctor') {
      setAuthAction('login');
    }
    setError('');
  };

  const handleActionSwitch = (nextAction) => {
    if (loading || authAction === nextAction) return;
    setAuthAction(nextAction);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (isRegister && !trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    if (isRegister && trimmedPhone && !/^\d{10}$/.test(trimmedPhone)) {
      setError('Phone number must be exactly 10 digits.');
      return;
    }

    if (!trimmedEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await authService.register({
          name: trimmedName,
          email: trimmedEmail,
          password,
          ...(trimmedPhone ? { phone: trimmedPhone } : {}),
        });
      }

      const response = await authService.login({
        email: trimmedEmail,
        password,
      });

      const resolvedRole =
        response?.role ?? response?.user?.role ?? response?.data?.role ?? null;

      // Never allow a patient account to gain doctor access via the Doctor tab
      if (isDoctorMode && resolvedRole !== 'doctor') {
        logout();
        setError(
          'This account does not have doctor permissions. Switch to Patient Sign In to continue.'
        );
        return;
      }

      login(response);
      navigate(resolvedRole === 'doctor' ? '/doctor' : '/book', {
        replace: true,
      });
    } catch (err) {
      setError(
        err?.message ||
          (isRegister
            ? 'Unable to create account. Please try again.'
            : 'Unable to sign in. Please check your credentials.')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center py-4">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 items-stretch anim-float-in">
        {/* Complementary healthcare-themed product & quotation panel */}
        <section className="neu-surface p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-[var(--radius-control)] bg-[var(--color-surface-main)] border border-[var(--color-border)] shadow-[var(--shadow-neu-raised-sm)]">
                  <Stethoscope
                    className="ui-icon ui-icon-lg text-[var(--color-text-primary)]"
                    aria-hidden="true"
                  />
                </span>
                <div className="flex flex-col">
                  <span className="text-[16px] font-semibold tracking-tight text-[var(--color-text-primary)]">
                    MediSlot
                  </span>
                  <span className="ui-caption">Clinic Appointment Platform</span>
                </div>
              </div>
              <Badge label="Healthcare SaaS" size="sm" variant="neutral" />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="m-0 text-[22px] md:text-[24px] font-semibold leading-snug tracking-tight text-[var(--color-text-primary)]">
                Structured scheduling for modern clinics and patients.
              </h1>
              <p className="m-0 text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
                Check real-time doctor slot availability, choose in-person or video consultations, and track every clinic visit in one workspace.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <div className="flex items-center gap-3 p-2.5 rounded-[var(--radius-control)] bg-[var(--color-surface-main)] border border-[var(--color-border)]">
                <Clock className="ui-icon ui-icon-sm text-[var(--color-text-primary)]" aria-hidden="true" />
                <span className="text-[12px] font-medium text-[var(--color-text-primary)]">
                  Live doctor and date-specific time-slot availability
                </span>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-[var(--radius-control)] bg-[var(--color-surface-main)] border border-[var(--color-border)]">
                <CalendarCheck2 className="ui-icon ui-icon-sm text-[var(--color-text-primary)]" aria-hidden="true" />
                <span className="text-[12px] font-medium text-[var(--color-text-primary)]">
                  Instant appointment numbering and visit status progression
                </span>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-[var(--radius-control)] bg-[var(--color-surface-main)] border border-[var(--color-border)]">
                <ShieldCheck className="ui-icon ui-icon-sm text-[var(--color-text-primary)]" aria-hidden="true" />
                <span className="text-[12px] font-medium text-[var(--color-text-primary)]">
                  Role-verified patient booking and doctor consultation portal
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-[var(--radius-control)] neu-inset flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <Quote className="ui-icon ui-icon-sm" aria-hidden="true" />
              <IconButton
                icon={RefreshCw}
                size="sm"
                ariaLabel="Next healthcare quote"
                onClick={() =>
                  setQuoteIndex((prev) => (prev + 1) % HEALTHCARE_QUOTES.length)
                }
              />
            </div>
            <p
              key={quoteIndex}
              className="m-0 text-[12px] italic text-[var(--color-text-primary)] leading-relaxed anim-fade-in"
            >
              “{activeQuote.text}”
            </p>
            <span className="ui-caption">— {activeQuote.author}</span>
          </div>
        </section>

        {/* Authentication Workspace */}
        <Card padding="lg" className="p-6 md:p-8 flex flex-col justify-center gap-5">
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-[18px] font-semibold text-[var(--color-text-primary)]">
              {isDoctorMode
                ? 'Doctor Portal Sign In'
                : isRegister
                  ? 'Create Patient Account'
                  : 'Patient Sign In'}
            </h2>
            <p className="m-0 ui-caption">
              {isDoctorMode
                ? 'Access your clinical appointment queue and status controls.'
                : isRegister
                  ? 'Register as a patient to start booking appointments.'
                  : 'Sign in to book appointments and manage upcoming visits.'}
            </p>
          </div>

          {/* Role Mode Selector */}
          <div className="flex flex-col gap-1.5">
            <span className="ui-caption font-medium">Sign-in portal</span>
            <div role="tablist" aria-label="Account role portal" className="ui-segmented">
              <button
                type="button"
                role="tab"
                aria-selected={!isDoctorMode}
                data-active={!isDoctorMode ? 'true' : undefined}
                onClick={() => handleRoleSwitch('patient')}
                className="ui-segmented-item"
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Patient Sign In</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isDoctorMode}
                data-active={isDoctorMode ? 'true' : undefined}
                onClick={() => handleRoleSwitch('doctor')}
                className="ui-segmented-item"
              >
                <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Doctor Sign In</span>
              </button>
            </div>
          </div>

          {/* Patient Login vs Registration toggle */}
          {!isDoctorMode && (
            <div role="tablist" aria-label="Patient authentication action" className="ui-segmented">
              <button
                type="button"
                role="tab"
                aria-selected={!isRegister}
                data-active={!isRegister ? 'true' : undefined}
                onClick={() => handleActionSwitch('login')}
                className="ui-segmented-item"
              >
                Existing Account
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isRegister}
                data-active={isRegister ? 'true' : undefined}
                onClick={() => handleActionSwitch('register')}
                className="ui-segmented-item"
              >
                Create Account
              </button>
            </div>
          )}

          <Divider />

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
            {isRegister && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Full Name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={setName}
                  placeholder="Your full name"
                  autoComplete="name"
                  leadingIcon={User}
                  required
                  disabled={loading}
                />

                <Input
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={setPhone}
                  placeholder="10-digit number"
                  autoComplete="tel"
                  leadingIcon={Phone}
                  disabled={loading}
                />
              </div>
            )}

            <Input
              label="Email"
              name="email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder={isDoctorMode ? 'doctor@clinic.com' : 'you@example.com'}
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
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              leadingIcon={Lock}
              required
              disabled={loading}
            />

            {error && <ErrorMessage message={error} />}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              leadingIcon={isRegister ? UserPlus : LogIn}
              className="w-full mt-1"
            >
              {isDoctorMode
                ? 'Sign In to Doctor Panel'
                : isRegister
                  ? 'Create Patient Account'
                  : 'Sign In'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default LoginPage;
