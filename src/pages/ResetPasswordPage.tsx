import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Lock, Key, ArrowLeft, RefreshCw, CheckCircle, Eye, EyeOff } from 'lucide-react';
import OTPInput from '../components/ui/OTPInput';

const ResetPasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { verifyResetOTP, resetPassword, isLoading } = useAuthStore();
    const [step, setStep] = useState(1); // 1: Verify OTP, 2: Set Password
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const email = location.state?.email || '';

    useEffect(() => {
        if (!email) {
            navigate('/forgot-password');
        }
    }, [email, navigate]);

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (otp.length !== 6) {
            setError('Please enter a valid 6-digit code');
            return;
        }

        const result = await verifyResetOTP(email, otp);
        if (result.success) {
            setStep(2);
        } else {
            setError(result.message || 'Verification failed');
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password.length < 8) {
            setError('Password must be at least 8 characters long');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        const result = await resetPassword({ email, otp, password });
        if (result.success) {
            navigate('/login', { state: { message: 'Password reset successful! Please login with your new password.' } });
        } else {
            setError(result.message || 'Failed to reset password');
        }
    };

    if (!email) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#7172f9]/5 to-[#9b9cfd]/5 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center space-x-2 mb-4">
                        <div className="bg-[#7172f9] p-3 rounded-xl">
                            <span className="text-white font-bold text-2xl">H</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">Hamro Rooms</h1>
                    </div>
                </div>

                <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {step === 1 ? 'Verify Code' : 'Set New Password'}
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            {step === 1
                                ? `Enter the 6-digit code sent to ${email}`
                                : 'Please enter a strong password for your account'}
                        </p>
                    </div>

                    {step === 1 ? (
                        <form className="space-y-6" onSubmit={handleVerifyOTP}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                                    Verification Code
                                </label>
                                <div className="flex justify-center">
                                    <OTPInput value={otp} onChange={setOtp} />
                                </div>
                            </div>

                            {error && (
                                <div className="rounded-xl bg-red-50 p-4 border border-red-100">
                                    <div className="text-sm text-red-700">{error}</div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#7172f9] hover:bg-[#7172f9]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7172f9] disabled:opacity-50 transition-all font-semibold"
                            >
                                {isLoading ? <RefreshCw className="animate-spin h-5 w-5" /> : 'Verify Code'}
                            </button>
                        </form>
                    ) : (
                        <form className="space-y-6" onSubmit={handleResetPassword}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    New Password
                                </label>
                                <div className="relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-10 pr-10 py-3 sm:text-sm border-gray-200 rounded-xl focus:ring-[#7172f9] focus:border-[#7172f9] transition-all"
                                        placeholder="Min. 8 characters"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5 text-gray-400" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-gray-400" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Confirm New Password
                                </label>
                                <div className="relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="block w-full pl-10 pr-10 py-3 sm:text-sm border-gray-200 rounded-xl focus:ring-[#7172f9] focus:border-[#7172f9] transition-all"
                                        placeholder="Repeat your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="h-5 w-5 text-gray-400" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-gray-400" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="rounded-xl bg-red-50 p-4 border border-red-100">
                                    <div className="text-sm text-red-700">{error}</div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#7172f9] hover:bg-[#7172f9]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7172f9] disabled:opacity-50 transition-all font-semibold"
                            >
                                {isLoading ? <RefreshCw className="animate-spin h-5 w-5" /> : 'Reset Password'}
                            </button>
                        </form>
                    )}

                    <div className="mt-8 text-center">
                        <button
                            onClick={() => navigate('/login')}
                            className="inline-flex items-center text-sm font-medium text-[#7172f9] hover:text-[#7172f9]/80 transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
