import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  seedIfNeeded, findUserByEmail, addUser, getSession, setSession, clearSession, uid,
} from './storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    seedIfNeeded();
    const s = getSession();
    if (s) setUser(s);
    setReady(true);
  }, []);

  const login = useCallback((email, password) => {
    const found = findUserByEmail(email);
    if (!found) return { ok: false, error: 'No account found with that email address.' };
    if (found.password !== password) return { ok: false, error: 'Incorrect password. Please try again.' };
    setSession(found);
    setUser(found);
    return { ok: true, user: found };
  }, []);

  const register = useCallback(({ name, email, password, role, org, phone, location }) => {
    if (findUserByEmail(email)) return { ok: false, error: 'An account with this email already exists.' };
    const newUser = {
      id: uid('u'),
      name, email, password, role,
      org: org || name,
      phone: phone || '',
      location: location || '',
      joined: new Date().toISOString().slice(0, 10),
    };
    addUser(newUser);
    setSession(newUser);
    setUser(newUser);
    return { ok: true, user: newUser };
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
