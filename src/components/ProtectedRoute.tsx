import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { User } from '@/types/auth'; // Make sure this path is correct for your project

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: User['role']; // Use User['role'] for type safety
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  // 1. Use the Zustand store instead of the old context hook
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const location = useLocation();

  // The isLoading check from AppRoutes already handles the initial app load.
  // This check is a secondary safeguard.
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // 2. If the user is not authenticated, redirect to the login page.
  // We save the user's intended location so we can redirect them back after login.
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. If a role is required and the user's role does not match, redirect to the home page.
  // This prevents them from seeing an "Access Denied" dead-end page.
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  // 4. If all checks pass, render the child component.
  return <>{children}</>;
};

export default ProtectedRoute;