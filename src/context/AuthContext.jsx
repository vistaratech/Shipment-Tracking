import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import db from '../database/db';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('shipflow_user');
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch { /* ignore */ }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    const found = await db.users.where('email').equals(email).first();
    if (!found) throw new Error('User not found');
    if (found.password !== password) throw new Error('Invalid password');
    if (found.status !== 'active') throw new Error('Account is disabled');

    const userData = {
      id: found.id, name: found.name, email: found.email, role: found.role,
      phone: found.phone, avatar: found.avatar, department: found.department,
    };
    setUser(userData);
    localStorage.setItem('shipflow_user', JSON.stringify(userData));

    await db.auditLogs.add({
      userId: found.id, action: 'login', entity: 'auth', entityId: null,
      changes: null, details: `${found.name} logged in`,
      createdAt: new Date().toISOString(),
    });

    return userData;
  }, []);

  const logout = useCallback(async () => {
    if (user) {
      await db.auditLogs.add({
        userId: user.id, action: 'logout', entity: 'auth', entityId: null,
        changes: null, details: `${user.name} logged out`,
        createdAt: new Date().toISOString(),
      });
    }
    setUser(null);
    localStorage.removeItem('shipflow_user');
  }, [user]);

  const updateProfile = useCallback(async (updates) => {
    if (!user) return;
    await db.users.update(user.id, updates);
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('shipflow_user', JSON.stringify(updated));
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
