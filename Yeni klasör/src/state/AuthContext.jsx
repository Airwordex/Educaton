import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Mock authentication using localStorage
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('edu.auth');
    if (raw) setUser(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('edu.auth', JSON.stringify(user));
    else localStorage.removeItem('edu.auth');
  }, [user]);

  const login = (email, role = 'student') => {
    setUser({ id: 'u1', email, role });
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


