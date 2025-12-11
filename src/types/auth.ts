// src/types/auth.ts

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'searcher' | 'owner' | 'admin';
  avatar?: string;
  phone?: string;
  location?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// Add the missing RegisterCredentials interface
export interface RegisterCredentials extends LoginCredentials {
  name: string;
}
