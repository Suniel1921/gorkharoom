import React from 'react';
import { Search, User, LogOut, Settings, Grid, LogIn, LayoutDashboard, Shield, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ThemeToggle } from '../theme/ThemeToggle';
import { useAuthStore } from '../../store/authStore'; // Changed from useAuth
import { useNavigate } from 'react-router-dom';

const ModernHeader: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuthStore(); // Changed from useAuth()
  const navigate = useNavigate();

  const handleShowAllRooms = () => {
    navigate('/all-rooms');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#7172f9] to-[#9b9cfd]"></div>
          <span className="text-xl font-bold bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] bg-clip-text text-transparent">
            RoomSpace
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground hover:bg-[#7172f9]/5"
            onClick={handleShowAllRooms}
          >
            <Grid className="w-4 h-4 mr-2" />
            Browse All Rooms
          </Button>
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground hover:bg-[#7172f9]/5"
            onClick={() => navigate('/owner-dashboard')}
          >
            Host your room
          </Button>
        </nav>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-[#7172f9] transition-colors" />
            <Input
              placeholder="Search rooms, locations..."
              className="pl-10 bg-background/50 border-border/50 focus:border-[#7172f9]/50 focus:ring-2 focus:ring-[#7172f9]/20 transition-all duration-300 rounded-full"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />

          {/* Authentication Section */}
          {isAuthenticated ? (
            /* User Menu for authenticated users */
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white">
                      {user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-background/95 backdrop-blur-sm border-border/50" align="end">
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{user?.name}</p>
                      {user?.isEmailVerified ? (
                        <Shield className="h-3 w-3 text-green-500" />
                      ) : (
                        <AlertCircle className="h-3 w-3 text-amber-500" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    {!user?.isEmailVerified && (
                      <button
                        onClick={() => navigate('/verify-email')}
                        className="text-[10px] text-amber-600 hover:underline text-left mt-1 font-bold"
                      >
                        Verify Email Now
                      </button>
                    )}
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer" onClick={() => navigate(user?.role === 'admin' ? '/admin-dashboard' : '/owner-dashboard')}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            /* Login button for unauthenticated users */
            <Button
              onClick={handleLogin}
              className="bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white border-0"
            >
              <LogIn className="mr-2 h-4 w-4" />
              Login
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default ModernHeader;