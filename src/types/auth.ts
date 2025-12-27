// src/types/auth.ts

export interface User {
  id: string;
  _id?: string;
  email: string;
  name: string;
  role: 'seeker' | 'owner' | 'admin';
  avatar?: string;
  phone?: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  area?: string;
  coordinates?: { lat: number; lng: number };
  isEmailVerified?: boolean;
  location?: string;
  accountStatus?: 'active' | 'suspended' | 'pending';
  createdAt?: string;
  devices?: Array<{
    platform: string;
    os: string;
    model: string;
    lastUsed: string;
  }>;
}

export interface UserStats {
  total: number;
  searchers?: number;
  seekers?: number;
  owners?: number;
  ownerCount?: number;
  totalUsers?: number;
  admins?: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  userStats: UserStats | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// Add the missing RegisterCredentials interface
export interface RegisterCredentials extends LoginCredentials {
  name: string;
  role?: 'seeker' | 'owner';
}
