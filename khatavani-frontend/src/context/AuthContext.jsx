import React, { createContext, useContext, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('khatavani_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('khatavani_token') || null);

  // Normal Backend Login / Register
  const loginUser = (authResponse, extraDetails = {}) => {
    const isDemoAccount =
      Boolean(extraDetails.isDemo) ||
      authResponse.email?.toLowerCase() === 'sharmastore.demo@khatavani.ai';

    const userPayload = {
      email: authResponse.email,
      role: authResponse.role,
      plan: authResponse.plan,
      shopName:
        extraDetails.shopName ||
        authResponse.shopName ||
        authResponse.email.split('@')[0].toUpperCase() + ' MART',
      isDemo: isDemoAccount,
    };

    if (isDemoAccount) {
      localStorage.setItem('khatavani_demo', 'true');
    } else {
      localStorage.removeItem('khatavani_demo');
    }

    localStorage.setItem('khatavani_token', authResponse.token);
    localStorage.setItem('khatavani_user', JSON.stringify(userPayload));

    setToken(authResponse.token);
    setUser(userPayload);
  };

  // 1-Click Real Backend Demo Shopkeeper Login (Auto-Seeded PostgreSQL Store)
  const loginAsDemo = async () => {
    const res = await api.demoLogin();
    loginUser(res.data, { isDemo: true });
  };

  // Clean Logout (Clears both real & demo sessions)
  const logoutUser = () => {
    localStorage.removeItem('khatavani_demo');
    localStorage.removeItem('khatavani_token');
    localStorage.removeItem('khatavani_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loginUser, loginAsDemo, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);