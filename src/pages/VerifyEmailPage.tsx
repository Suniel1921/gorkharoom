import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore, getRedirectPath } from '../store/authStore';
import { Shield, ArrowLeft, RefreshCw, CheckCircle } from 'lucide-react';
import OTPInput from '../components/ui/OTPInput';

const VerifyEmailPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, verifyEmail, resendOTP, isLoading } = useAuthStore();
    const [otp, setOtp] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);

    const isFromRegister = location.state?.fromRegister || false;

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setCanResend(true);
        }
        return () => clearInterval(interval);
    }, [timer]);

    useEffect(() => {
        // If not coming directly from registration, send a fresh OTP on mount
        if (!isFromRegister) {
            resendOTP().catch(err => {
                console.error('Failed to send initial OTP:', err);
            });
        }
    }, []);

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (otp.length !== 6) {
            setError('Please enter a valid 6-digit code');
            return;
        }

        const result = await verifyEmail(otp);
        if (result.success) {
            setSuccess('Email verified successfully! Redirecting...');
            const redirectPath = user ? getRedirectPath(user.role) : '/';
            setTimeout(() => navigate(redirectPath), 2000);
        } else {
            setError(result.message || 'Verification failed');
        }
    };

    const handleResend = async () => {
        setError(null);
        const result = await resendOTP();
        if (result.success) {
            setSuccess('A new code has been sent to your email.');
            setTimer(60);
            setCanResend(false);
        } else {
            setError(result.message || 'Failed to resend code');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <Shield className="h-12 w-12 text-primary" />
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Verify your email
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    We've sent a 6-digit code to <span className="font-medium text-gray-900">{user?.email}</span>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form className="space-y-6" onSubmit={handleVerify}>
                        <div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 text-center mb-4">
                                    Enter Verification Code
                                </label>
                                <OTPInput
                                    value={otp}
                                    onChange={setOtp}
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="rounded-md bg-red-50 p-4">
                                <div className="text-sm text-red-700">{error}</div>
                            </div>
                        )}

                        {success && (
                            <div className="rounded-md bg-green-50 p-4 flex items-center">
                                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                                <div className="text-sm text-green-700">{success}</div>
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 transition-all"
                            >
                                {isLoading ? <RefreshCw className="animate-spin h-5 w-5" /> : 'Verify Email'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Didn't receive the code?</span>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            {canResend ? (
                                <button
                                    onClick={handleResend}
                                    className="font-medium text-primary hover:text-primary/80"
                                >
                                    Resend Code
                                </button>
                            ) : (
                                <span className="text-gray-400">Resend in {timer}s</span>
                            )}
                        </div>
                    </div>

                    {isFromRegister && (
                        <div className="mt-4 text-center">
                            <button
                                onClick={() => navigate('/')}
                                className="text-sm text-gray-500 hover:text-gray-700"
                            >
                                Verify Later
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyEmailPage;
