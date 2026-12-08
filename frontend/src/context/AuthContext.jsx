import React, { createContext, useCallback, useMemo, useState } from 'react';

const AUTH_STORAGE_KEY = 'medislot_auth';

const EMPTY_AUTH = {
  user: null,
  token: null,
  role: null,
};

function readStoredAuth() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return EMPTY_AUTH;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.token) return EMPTY_AUTH;
    return {
      user: parsed.user ?? null,
      token: parsed.token ?? null,
      role: parsed.role ?? parsed.user?.role ?? null,
    };
  } catch {
    return EMPTY_AUTH;
  }
}

function writeStoredAuth(authState) {
  try {
    if (!authState.token) {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }
}

export const AuthContext = createContext({
  user: null,
  token: null,
  role: null,
  login: () => {},
  logout: () => {},
});

/**
 * Provides global authentication state ({ user, token, role }) and login/logout actions.
 */
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => readStoredAuth());

  const login = useCallback((payload) => {
    const source = payload?.data ?? payload ?? {};
    const user = source.user ?? null;
    const token = source.token ?? null;
    const role = source.role ?? user?.role ?? null;

    const nextAuth = { user, token, role };
    setAuth(nextAuth);
    writeStoredAuth(nextAuth);
  }, []);

  const logout = useCallback(() => {
    setAuth(EMPTY_AUTH);
    writeStoredAuth(EMPTY_AUTH);
  }, []);

  const value = useMemo(
    () => ({
      user: auth.user,
      token: auth.token,
      role: auth.role,
      login,
      logout,
    }),
    [auth.user, auth.token, auth.role, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
