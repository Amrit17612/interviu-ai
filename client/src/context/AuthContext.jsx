/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const isAuthenticated = !!user;

  const login = async (email, _password) => {
    setLoading(true);
    try {
      // Simulate short network delay (~500–800ms)
      await new Promise((resolve) => setTimeout(resolve, 600));
      setUser({ email, name: email.split('@')[0] });
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, _password) => {
    setLoading(true);
    try {
      // Simulate short network delay (~500–800ms)
      await new Promise((resolve) => setTimeout(resolve, 600));
      setUser({ email, name });
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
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
