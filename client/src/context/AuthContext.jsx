/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Scaffold: Check for existing JWT in localStorage on mount
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Mock authentication state restore for setup validation
          setUser({
            id: 'mock-user-123',
            name: 'Premium Candidate',
            email: 'candidate@interviu.ai',
          });
        }
      } catch (error) {
        console.error('Auth verification failed:', error);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, _password) => {
    // Scaffold: Simulate login
    setLoading(true);
    try {
      localStorage.setItem('token', 'mock-jwt-token-value');
      setUser({ id: 'mock-user-123', name: 'Premium Candidate', email });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, _password) => {
    // Scaffold: Simulate registration
    setLoading(true);
    try {
      localStorage.setItem('token', 'mock-jwt-token-value');
      setUser({ id: 'mock-user-123', name, email });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
