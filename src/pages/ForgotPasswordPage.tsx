import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Mail, ArrowLeft, RefreshCw } from 'lucide-react';

const ForgotPasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const { forgotPassword, isLoading } = useAuthStore();
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!email) {
            setError('Please enter your email address');
            return;
        }

        const result = await forgotPassword(email);
        if (result.success) {
            setSuccess('A 6-digit code has been sent to your email.');
            setTimeout(() => navigate('/reset-password', { state: { email } }), 2000);
        } else {
            setError(result.message || 'Failed to send reset code');
        }
    };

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
                            Forgot Password?
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Enter your email address and we'll send you a code to reset your password.
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <div className="relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 py-3 sm:text-sm border-gray-200 rounded-xl focus:ring-[#7172f9] focus:border-[#7172f9] transition-all"
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="rounded-xl bg-red-50 p-4 border border-red-100">
                                <div className="text-sm text-red-700">{error}</div>
                            </div>
                        )}

                        {success && (
                            <div className="rounded-xl bg-green-50 p-4 border border-green-100">
                                <div className="text-sm text-green-700">{success}</div>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#7172f9] hover:bg-[#7172f9]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7172f9] disabled:opacity-50 transition-all font-semibold"
                        >
                            {isLoading ? <RefreshCw className="animate-spin h-5 w-5" /> : 'Send Reset Code'}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <Link to="/login" className="inline-flex items-center text-sm font-medium text-[#7172f9] hover:text-[#7172f9]/80 transition-colors">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
