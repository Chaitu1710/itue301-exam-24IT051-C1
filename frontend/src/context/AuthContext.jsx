import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('medislot_token'));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('medislot_user');
    return stored ? JSON.parse(stored) : null;
  });

  const role = user?.role || null;

  const login = (newToken, newUser) => {
    localStorage.setItem('medislot_token', newToken);
    localStorage.setItem('medislot_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('medislot_token');
    localStorage.removeItem('medislot_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

