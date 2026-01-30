import React, { createContext, useState, useEffect, useContext } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = (userData) => {
    const isAdmin = !!userData.isAdmin;
    const normalized = {
      ...userData,
      role: isAdmin ? 'admin' : 'student',
      subscribed: userData.subscribed ?? false
    };
    setUser(normalized);
  };

  const logout = () => {
    setUser(null);
  };

  const activateSubscription = () => {
    if (!user) return;
    const updated = { ...user, subscribed: true };
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, activateSubscription }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
