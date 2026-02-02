// src/components/auth/RegisterForm.tsx

import React, { useState } from 'react';
import { Eye, EyeOff, User, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../hooks/use-toast';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const RegisterForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'owner' | 'seeker'>('owner');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const { register, isLoading } = useAuthStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast({
        title: "Registration Failed",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      });
      return;
    }

    // Gmail-only validation
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      toast({
        title: "Registration Failed",
        description: "We only accept Gmail accounts (@gmail.com)",
        variant: "destructive",
      });
      return;
    }

    const result = await register({ name, email, password, role });

    if (result.success) {
      toast({
        title: "Registration Successful",
        description: "Your account has been created. Please verify your email.",
      });
      navigate('/verify-email', { state: { fromRegister: true } });
    } else {
      toast({
        title: "Registration Failed",
        description: result.message || "An unknown error occurred. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7172f9]/5 to-[#9b9cfd]/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="bg-[#7172f9] p-3 rounded-xl">
              <span className="text-white font-bold text-2xl">H</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Hamro Rooms</h1>
          </div>
          <p className="text-gray-600">Find your perfect room in Nepal</p>
        </div>

        {/* Register Form */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Create an Account</CardTitle>
            <CardDescription>
              Join as a room owner or seeker to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div className="space-y-2">
                <Label>I am a...</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('owner')}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                      role === 'owner'
                        ? "border-[#7172f9] bg-[#7172f9]/5"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <User className={cn("w-6 h-6", role === 'owner' ? "text-[#7172f9]" : "text-gray-400")} />
                    <span className={cn("font-semibold text-sm", role === 'owner' ? "text-[#7172f9]" : "text-gray-600")}>
                      Room Owner
                    </span>
                    <span className="text-xs text-gray-500 text-center">I have rooms to rent</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('seeker')}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                      role === 'seeker'
                        ? "border-[#7172f9] bg-[#7172f9]/5"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <Users className={cn("w-6 h-6", role === 'seeker' ? "text-[#7172f9]" : "text-gray-400")} />
                    <span className={cn("font-semibold text-sm", role === 'seeker' ? "text-[#7172f9]" : "text-gray-600")}>
                      Room Seeker
                    </span>
                    <span className="text-xs text-gray-500 text-center">I'm looking for a room</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Check Gmail while typing (only if they've entered something with @)
                    if (e.target.value.includes('@') && !e.target.value.toLowerCase().endsWith('@gmail.com')) {
                      setEmailError('We only accept Gmail accounts (@gmail.com)');
                    } else {
                      setEmailError('');
                    }
                  }}
                  placeholder="Enter your Gmail address"
                  required
                />
                {emailError && <p className="text-xs text-red-500">{emailError}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password (min. 8 characters)"
                    required
                    minLength={8}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-gray-500">Must be at least 8 characters long</p>
              </div>

              <Button type="submit" className="w-full bg-[#7172f9] hover:bg-[#7172f9]/90" disabled={isLoading}>
                {isLoading ? 'Creating account...' : 'Sign Up'}
              </Button>
            </form>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link to="/login" className="underline text-[#7172f9] hover:text-[#7172f9]/80">
                Sign In
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterForm;