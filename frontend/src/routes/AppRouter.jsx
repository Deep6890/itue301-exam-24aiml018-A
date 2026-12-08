import React, { Suspense, lazy, useMemo } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  CalendarPlus,
  LogIn,
  Stethoscope,
} from 'lucide-react';
import { LoadingIndicator } from '../components/index.js';
import { AppLayout } from '../layouts/index.js';
import { useAuth } from '../hooks/useAuth.js';
import { LoginPage } from '../pages/LoginPage.jsx';
import { BookAppointmentPage } from '../pages/BookAppointmentPage.jsx';
import { MyAppointmentsPage } from '../pages/MyAppointmentsPage.jsx';
import { ProtectedRoute } from './ProtectedRoute.jsx';

const DoctorPanel = lazy(() => import('../pages/DoctorPanel.jsx'));

/**
 * Application router configuring '/', '/book', '/my-appointments', and '/doctor'
 * inside the shared AppLayout with role-controlled navigation.
 */
export function AppRouter() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, token, role, logout } = useAuth();

  const navItems = useMemo(() => {
    if (!token) {
      return [{ to: '/', label: 'Login', icon: LogIn }];
    }

    if (role === 'doctor') {
      return [{ to: '/doctor', label: 'Doctor Panel', icon: Stethoscope }];
    }

    return [
      { to: '/book', label: 'Book Appointment', icon: CalendarPlus },
      { to: '/my-appointments', label: 'My Appointments', icon: CalendarCheck },
    ];
  }, [token, role]);

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <AppLayout
      brandTitle="MediSlot"
      brandIcon={Stethoscope}
      navItems={navItems}
      activePath={location.pathname}
      user={user}
      role={role}
      showNavigation={Boolean(token)}
      onLogout={token ? handleLogout : undefined}
    >
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/book" element={<BookAppointmentPage />} />
          <Route path="/my-appointments" element={<MyAppointmentsPage />} />
        </Route>

        <Route
          element={
            <ProtectedRoute
              requiredRole="doctor"
              redirectTo="/my-appointments"
            />
          }
        >
          <Route
            path="/doctor"
            element={
              <Suspense
                fallback={
                  <div className="py-10 flex justify-center">
                    <LoadingIndicator label="Loading doctor tools…" />
                  </div>
                }
              >
                <DoctorPanel />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </AppLayout>
  );
}

export default AppRouter;
