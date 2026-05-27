import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  oauthLogin: (provider: string) => void;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isAdmin: false,
  login: async (email, _password) => {
    // Simulate auth
    await new Promise((r) => setTimeout(r, 800));
    const user: User = {
      id: 'usr_' + Math.random().toString(36).slice(2),
      name: email.split('@')[0],
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      role: email.includes('admin') ? 'admin' : 'editor',
      workspace: 'Forge Enterprise',
    };
    set({ user, isAuthenticated: true, isAdmin: user.role === 'admin' });
    return true;
  },
  register: async (name, email, _password) => {
    await new Promise((r) => setTimeout(r, 800));
    const user: User = {
      id: 'usr_' + Math.random().toString(36).slice(2),
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      role: 'editor',
      workspace: 'Forge Enterprise',
    };
    set({ user, isAuthenticated: true, isAdmin: false });
    return true;
  },
  logout: () => set({ user: null, isAuthenticated: false, isAdmin: false }),
  oauthLogin: (provider) => {
    const user: User = {
      id: 'usr_' + Math.random().toString(36).slice(2),
      name: provider + ' User',
      email: `user@${provider}.com`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
      role: 'editor',
      workspace: 'Forge Enterprise',
    };
    set({ user, isAuthenticated: true, isAdmin: false });
  },
  setUser: (user) => set({ user, isAuthenticated: !!user, isAdmin: user?.role === 'admin' }),
}));
