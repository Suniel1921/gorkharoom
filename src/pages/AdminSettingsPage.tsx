import React from 'react';
import AdminSidebar from '../components/layout/AdminSidebar';
import { useAuthStore } from '../store/authStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Shield, Smartphone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AdminSettingsPage: React.FC = () => {
    const { user } = useAuthStore();
    const { toast } = useToast();

    const handleAlert = () => {
        toast({
            title: "Feature Not Available",
            description: "Admin settings are managed through the system configuration",
            duration: 3000,
        });
    };

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Admin Settings</h1>
                    <p className="text-gray-600">Manage your admin account settings</p>
                </div>

                <div className="max-w-2xl">
                    {/* Profile Section */}
                    <Card className="p-8 border-none shadow-sm mb-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h2>

                        <div className="flex items-center gap-6 mb-8">
                            <Avatar className="h-24 w-24 border-4 border-[#7172f9]/20">
                                <AvatarImage src={user?.avatar} alt={user?.name} />
                                <AvatarFallback className="bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white text-2xl font-bold">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">{user?.name}</h3>
                                <p className="text-gray-600 capitalize flex items-center gap-2">
                                    <Shield className="w-4 h-4" />
                                    {user?.role} Administrator
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    <User className="w-4 h-4 inline mr-2" />
                                    Full Name
                                </label>
                                <Input
                                    value={user?.name || ''}
                                    disabled
                                    className="bg-gray-100 cursor-not-allowed"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    <Mail className="w-4 h-4 inline mr-2" />
                                    Email Address
                                </label>
                                <Input
                                    type="email"
                                    value={user?.email || ''}
                                    disabled
                                    className="bg-gray-100 cursor-not-allowed"
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Button
                                onClick={handleAlert}
                                className="bg-[#7172f9] hover:bg-[#5f60d9]"
                            >
                                Update Profile
                            </Button>
                            <Button variant="outline" disabled className="cursor-not-allowed">
                                Cancel
                            </Button>
                        </div>
                    </Card>

                    {/* System Settings */}
                    <Card className="p-8 border-none shadow-sm mb-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">System Settings</h2>
                        <div className="space-y-4">
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={handleAlert}
                            >
                                Platform Configuration
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={handleAlert}
                            >
                                Email Notifications
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={handleAlert}
                            >
                                Security Settings
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start text-red-600 hover:bg-red-50"
                                onClick={handleAlert}
                            >
                                Backup & Restore
                            </Button>
                        </div>
                    </Card>

                    {/* Info Card */}
                    <Card className="p-6 border-none shadow-sm bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold mb-1">Advanced Settings</h3>
                                <p className="text-white/90 text-sm">
                                    For advanced system configuration and database management, please contact the system administrator or access the server configuration panel.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default AdminSettingsPage;
