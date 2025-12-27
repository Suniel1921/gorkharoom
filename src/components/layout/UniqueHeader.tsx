import React, { useState, useEffect } from 'react';
import { Search, User, LogOut, Settings, LayoutDashboard, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '../../store/authStore';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const UniqueHeader: React.FC = () => {
    const { user, logout, isAuthenticated } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHome = location.pathname === '/';

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-4 sm:px-6 lg:px-8 py-4",
                    scrolled ? "py-2" : "py-4"
                )}
            >
                <div
                    className={cn(
                        "max-w-7xl mx-auto rounded-full transition-all duration-300 flex items-center justify-between px-6 py-3",
                        scrolled || !isHome
                            ? "bg-white/80 backdrop-blur-md shadow-lg border border-white/20"
                            : "bg-transparent"
                    )}
                >
                    {/* Logo */}
                    <div
                        className="flex items-center space-x-2 cursor-pointer group"
                        onClick={() => navigate('/')}
                    >
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                            <span className="text-white font-bold text-lg">R</span>
                        </div>
                        <span className={cn(
                            "text-xl font-bold tracking-tight transition-colors",
                            scrolled || !isHome ? "text-gray-900" : "text-white"
                        )}>
                            RoomSpace
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/10">
                        {['Home', 'Stays', 'Experiences', 'Online'].map((item) => (
                            <Button
                                key={item}
                                variant="ghost"
                                onClick={() => item === 'Home' ? navigate('/') : navigate('/all-rooms')}
                                className={cn(
                                    "rounded-full px-5 font-medium transition-all hover:bg-white/20",
                                    scrolled || !isHome ? "text-gray-700 hover:text-black" : "text-white hover:text-white"
                                )}
                            >
                                {item}
                            </Button>
                        ))}
                    </nav>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-3">
                        <Button
                            variant="ghost"
                            className={cn(
                                "hidden sm:flex rounded-full font-medium",
                                scrolled || !isHome ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/20"
                            )}
                            onClick={() => navigate('/owner-dashboard')}
                        >
                            Host your home
                        </Button>

                        {isAuthenticated ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden border-2 border-white/20 hover:border-white/50 transition-colors">
                                        <Avatar className="h-full w-full">
                                            <AvatarImage src={user?.avatar} alt={user?.name} />
                                            <AvatarFallback className="bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white">
                                                {user?.name?.charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 mt-2 rounded-2xl border-gray-100 shadow-xl bg-white/95 backdrop-blur-lg" align="end">
                                    <div className="flex items-center justify-start gap-3 p-3 bg-gray-50/50 rounded-t-xl">
                                        <div className="flex flex-col space-y-0.5">
                                            <p className="font-bold text-sm text-gray-900">{user?.name}</p>
                                            <p className="text-xs text-gray-500">{user?.email}</p>
                                        </div>
                                    </div>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="cursor-pointer py-2.5 rounded-lg focus:bg-gray-50">
                                        <User className="mr-2 h-4 w-4 text-gray-500" />
                                        Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="cursor-pointer py-2.5 rounded-lg focus:bg-gray-50" onClick={() => navigate(user?.role === 'admin' ? '/admin-dashboard' : '/owner-dashboard')}>
                                        <LayoutDashboard className="mr-2 h-4 w-4 text-gray-500" />
                                        Dashboard
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="cursor-pointer py-2.5 rounded-lg focus:bg-gray-50">
                                        <Settings className="mr-2 h-4 w-4 text-gray-500" />
                                        Settings
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={logout} className="cursor-pointer py-2.5 rounded-lg text-red-600 focus:bg-red-50 focus:text-red-700">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Logout
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button
                                onClick={() => navigate('/login')}
                                className="rounded-full bg-white text-black hover:bg-gray-100 font-bold px-6 shadow-lg hover:shadow-xl transition-all"
                            >
                                Sign in
                            </Button>
                        )}

                        {/* Mobile Menu Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className={cn("md:hidden rounded-full", scrolled || !isHome ? "text-black" : "text-white")}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden animate-in slide-in-from-top-10 duration-300">
                    <nav className="flex flex-col space-y-4">
                        {['Home', 'Stays', 'Experiences', 'Online'].map((item) => (
                            <Button
                                key={item}
                                variant="ghost"
                                className="justify-start text-lg font-medium py-6"
                                onClick={() => {
                                    item === 'Home' ? navigate('/') : navigate('/all-rooms');
                                    setMobileMenuOpen(false);
                                }}
                            >
                                {item}
                            </Button>
                        ))}
                        <div className="h-px bg-gray-100 my-4" />
                        <Button
                            className="w-full bg-[#7172f9] text-white rounded-xl py-6 text-lg"
                            onClick={() => navigate('/owner-dashboard')}
                        >
                            Host your home
                        </Button>
                    </nav>
                </div>
            )}
        </>
    );
};

export default UniqueHeader;
