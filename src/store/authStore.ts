// src/store/authStore.ts

import { create } from 'zustand';
import { User, AuthState, LoginCredentials, DUMMY_CREDENTIALS, DUMMY_USERS } from '../types/auth';

// Define the store's interface, including state and actions
interface AuthStore extends AuthState {
  checkAuth: () => void;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
}

// Create the store
export const useAuthStore = create<AuthStore>((set) => ({
  // --- STATE ---
  user: null,
  isAuthenticated: false,
  // Start with isLoading: true to show a loader on initial app load
  // while we check for a stored session.
  isLoading: true,

  // --- ACTIONS ---

  /**
   * Checks for a user session in localStorage.
   * This replaces the initial useEffect in the AuthProvider.
   */
  checkAuth: () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user: User = JSON.parse(storedUser);
        set({ user, isAuthenticated: true, isLoading: false });
      } catch (error) {
        // Handle potential JSON parsing errors
        localStorage.removeItem('user');
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } else {
      // No user found, just finish loading
      set({ isLoading: false });
    }
  },

  /**
   * Logs the user in with the provided credentials.
   */
  login: async (credentials: LoginCredentials): Promise<boolean> => {
    // Set loading state to true immediately
    set({ isLoading: true });

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check dummy credentials
    const user = DUMMY_USERS.find(u => u.email === credentials.email);
    const validCredentials = Object.values(DUMMY_CREDENTIALS).find(
      cred => cred.email === credentials.email && cred.password === credentials.password
    );

    if (user && validCredentials) {
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
      // Redirect to home page after login
      window.location.href = '/';
      return true;
    } else {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return false;
    }
  },

  /**
   * Logs the user out, clearing the session.
   */
  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false, isLoading: false });
    // Redirect to home page after logout
    window.location.href = '/';
  },
}));