import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Guards routes requiring authentication and optional role membership.
 * Redirects unauthenticated users to '/' and unauthorized roles to redirectTo.
 *
 * @param {Object} props
 * @param {string} [props.requiredRole]
 * @param {string} [props.redirectTo='/my-appointments']
 * @param {boolean} [props.bypass=false]
 * @param {React.ReactNode} [props.children]
 */
export function ProtectedRoute({
  requiredRole,
  redirectTo = '/my-appointments',
  bypass = false,
  children,
}) {
  const { token, role } = useAuth();

  if (!bypass) {
    if (!token) {
      return <Navigate to="/" replace />;
    }

    if (requiredRole && role !== requiredRole) {
      return <Navigate to={redirectTo} replace />;
    }
  }

  return children ?? <Outlet />;
}

export default ProtectedRoute;
