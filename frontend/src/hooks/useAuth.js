import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

/**
 * Reusable hook to access global authentication state and actions.
 * @returns {{ user: Object|null, token: string|null, role: string|null, login: (payload: Object) => void, logout: () => void }}
 */
export function useAuth() {
  return useContext(AuthContext);
}

export default useAuth;
