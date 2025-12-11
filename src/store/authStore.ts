// src/store/authStore.ts

import { create } from 'zustand';
// Correctly import all necessary types, including the new RegisterCredentials
import { User, AuthState, LoginCredentials, RegisterCredentials } from '../types/auth';

// Correctly define the API base URL for authentication endpoints.
// For production, you would use an environment variable like import.meta.env.VITE_API_URL
const API_BASE_URL = 'http://localhost:3000/api/auth'; 

interface AuthStore extends AuthState {
  register: (credentials: RegisterCredentials) => Promise<{ success: boolean; message?: string }>;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

// Helper function to determine the redirect path based on user role
const getRedirectPath = (role: User['role']) => {
  switch (role) {
    case 'admin':
      return '/admin-dashboard';
    case 'owner':
      return '/owner-dashboard';
    case 'searcher':
    default:
      return '/';
  }
};

export const useAuthStore = create<AuthStore>((set, get) => ({
  // --- STATE ---
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start true to handle initial auth check

  // --- ACTIONS ---

  /**
   * Registers a new user, logs them in, and redirects.
   */
  register: async (credentials: RegisterCredentials) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      const user: User = data;
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
      
      window.location.href = getRedirectPath(user.role);
      return { success: true };

    } catch (error: any) {
      set({ isLoading: false });
      return { success: false, message: error.message };
    }
  },

  /**
   * Logs the user in by calling the backend API.
   */
  login: async (credentials: LoginCredentials) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
        credentials: 'include',
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      
      const user: User = data;
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });

      window.location.href = getRedirectPath(user.role);
      return { success: true };

    } catch (error: any) {
      set({ isLoading: false });
      return { success: false, message: error.message };
    }
  },

  /**
   * Logs the user out by clearing the cookie on the backend.
   */
  logout: async () => {
    try {
      await fetch(`${API_BASE_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      localStorage.removeItem('user');
      set({ user: null, isAuthenticated: false, isLoading: false });
      window.location.href = '/';
    }
  },

  /**
   * Checks if a user session is active by verifying the cookie with the backend.
   */
  checkAuth: async () => {
    if (get().isAuthenticated) {
      set({ isLoading: false });
      return;
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/check-auth`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('No active session');
      }

      const user: User = await response.json();
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });

    } catch (error) {
      localStorage.removeItem('user');
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));





