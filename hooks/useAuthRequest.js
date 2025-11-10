import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthService from '@/services/AuthService';

/**
 * Custom hook for authentication requests
 */
export function useAuthRequest() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  /**
   * Login handler
   */
  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const userData = await AuthService.login(username, password);
      AuthService.saveUser(userData);
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout handler
   */
  const logout = async () => {
    setLoading(true);
    setError(null);
    
    try {
      await AuthService.logout();
      AuthService.removeUser();
      router.push('/login');
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get current user
   */
  const getCurrentUser = () => {
    return AuthService.getCurrentUser();
  };

  return {
    login,
    logout,
    getCurrentUser,
    loading,
    error,
  };
}
