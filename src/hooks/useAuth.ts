import { useState, useEffect } from 'react';
import { User, AuthState } from '@/types';
import { getUsers, addUser, getCurrentUser, setCurrentUser, generateId } from '@/lib/storage';

export function useAuth(): AuthState & {
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (name: string, email: string, password: string, role: 'seller' | 'bidder' | 'both') => { success: boolean; error?: string };
  logout: () => void;
} {
  const [user, setUser] = useState<User | null>(getCurrentUser());

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  const login = (email: string, password: string): { success: boolean; error?: string } => {
    const users = getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { success: false, error: 'Invalid email or password' };
    setUser(found);
    return { success: true };
  };

  const register = (name: string, email: string, password: string, role: 'seller' | 'bidder' | 'both'): { success: boolean; error?: string } => {
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser: User = {
      id: generateId(),
      name,
      email,
      password,
      role,
      createdAt: new Date().toISOString(),
    };
    addUser(newUser);
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setCurrentUser(null);
  };

  return { user, isAuthenticated: !!user, login, register, logout };
}
