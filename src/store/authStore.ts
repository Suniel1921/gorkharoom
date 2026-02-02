// src/store/authStore.ts

import { create } from 'zustand';
import { User, AuthState, LoginCredentials, RegisterCredentials } from '../types/auth';

const API_BASE_URL = `${import.meta.env.VITE_API_URL}/auth`;

interface AuthStore extends AuthState {
  users: User[];
  register: (credentials: RegisterCredentials) => Promise<{ success: boolean; message?: string }>;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  googleLogin: (idToken: string) => Promise<{ success: boolean; message?: string; user?: User }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  fetchUserStats: () => Promise<void>;
  fetchAllUsers: () => Promise<void>;
  updateUserStatus: (userId: string, status: 'active' | 'suspended' | 'pending') => Promise<{ success: boolean; message?: string }>;
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; message?: string }>;
  verifyEmail: (otp: string) => Promise<{ success: boolean; message?: string }>;
  resendOTP: () => Promise<{ success: boolean; message?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message?: string }>;
  verifyResetOTP: (email: string, otp: string) => Promise<{ success: boolean; message?: string }>;
  resetPassword: (data: any) => Promise<{ success: boolean; message?: string }>;
}

export const getRedirectPath = (role: User['role']) => {
  switch (role) {
    case 'admin':
      return '/admin-dashboard';
    case 'owner':
      return '/owner-dashboard';
    case 'seeker':
    default:
      return '/';
  }
};

const getDeviceInfo = () => {
  const ua = navigator.userAgent;
  let os = "Unknown OS";
  if (ua.indexOf("Win") !== -1) os = "Windows";
  if (ua.indexOf("Mac") !== -1) os = "macOS";
  if (ua.indexOf("Linux") !== -1) os = "Linux";
  if (ua.indexOf("Android") !== -1) os = "Android";
  if (ua.indexOf("like Mac") !== -1) os = "iOS";

  let browser = "Unknown Browser";
  if (ua.indexOf("Chrome") !== -1) browser = "Chrome";
  else if (ua.indexOf("Firefox") !== -1) browser = "Firefox";
  else if (ua.indexOf("Safari") !== -1) browser = "Safari";
  else if (ua.indexOf("Edge") !== -1) browser = "Edge";

  return {
    platform: 'web',
    os,
    model: `${browser} on ${os}`
  };
};

const getCurrentLocation = (): Promise<{ lat: number; lng: number } | undefined> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(undefined);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        console.log('Error getting location:', error);
        resolve(undefined);
      }
    );
  });
};

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  userStats: null,
  users: [],

  register: async (credentials: RegisterCredentials) => {
    set({ isLoading: true });
    try {
      const coordinates = await getCurrentLocation();
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...credentials, deviceInfo: getDeviceInfo(), coordinates }),
        credentials: 'include',
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed');

      const user: User = data;
      if ('token' in user) delete (user as any).token;
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });

      return { success: true };
    } catch (error: any) {
      set({ isLoading: false });
      return { success: false, message: error.message };
    }
  },

  login: async (credentials: LoginCredentials) => {
    set({ isLoading: true });
    try {
      const coordinates = await getCurrentLocation();
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...credentials, deviceInfo: getDeviceInfo(), coordinates }),
        credentials: 'include',
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed');

      const user: User = data;
      if ('token' in user) delete (user as any).token;
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });

      return { success: true };
    } catch (error: any) {
      set({ isLoading: false });
      return { success: false, message: error.message };
    }
  },

  googleLogin: async (idToken: string) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        credentials: 'include',
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Google login failed');

      const user: User = data;
      if ('token' in user) delete (user as any).token;
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });

      return { success: true, user };
    } catch (error: any) {
      set({ isLoading: false });
      return { success: false, message: error.message };
    }
  },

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

  checkAuth: async () => {
    if (get().isAuthenticated) {
      set({ isLoading: false });
      return;
    }

    // On web, we check if we have a user in localStorage as a hint
    // If not, we don't strictly need to call check-auth every time unless we want to be sure
    if (!localStorage.getItem('user')) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/check-auth`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) throw new Error('No active session');

      const user: User = await response.json();
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      localStorage.removeItem('user');
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  fetchUserStats: async () => {
    try {
      const USERS_API_URL = `${import.meta.env.VITE_API_URL}/users`;
      const response = await fetch(`${USERS_API_URL}/stats`, {
        method: 'GET',
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch user stats');
      const stats = await response.json();
      set({ userStats: stats });
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  },

  fetchAllUsers: async () => {
    try {
      const USERS_API_URL = `${import.meta.env.VITE_API_URL}/users`;
      const response = await fetch(USERS_API_URL, {
        method: 'GET',
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch users');
      const users = await response.json();
      set({ users });
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  },

  updateUserStatus: async (userId: string, status: 'active' | 'suspended' | 'pending') => {
    try {
      const USERS_API_URL = `${import.meta.env.VITE_API_URL}/users`;
      const response = await fetch(`${USERS_API_URL}/${userId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
        credentials: 'include',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to update user status');
      set(state => ({
        users: state.users.map(u => u.id === userId ? { ...u, accountStatus: status } : u)
      }));
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  updateProfile: async (data: Partial<User>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/update-profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Profile update failed');
      const updatedUser = { ...get().user, ...result } as User;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      set({ user: updatedUser });
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  verifyEmail: async (otp: string) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp }),
        credentials: 'include',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Verification failed');
      const updatedUser = { ...get().user, isEmailVerified: true } as User;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      set({ user: updatedUser, isLoading: false });
      return { success: true };
    } catch (error: any) {
      set({ isLoading: false });
      return { success: false, message: error.message };
    }
  },

  resendOTP: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/resend-otp`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to resend OTP');
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  forgotPassword: async (email: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
        credentials: 'include',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to send reset OTP');
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  verifyResetOTP: async (email: string, otp: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/verify-reset-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Verification failed');
      return { success: true, message: data.message };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  resetPassword: async (data: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Failed to reset password');
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },
}));
