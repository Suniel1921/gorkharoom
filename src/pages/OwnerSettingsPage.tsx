import React from 'react';
import { useAuthStore } from '../store/authStore';
import OwnerSidebar from '../components/layout/OwnerSidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Phone, MapPin, Save, Smartphone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const OwnerSettingsPage: React.FC = () => {
    const { user } = useAuthStore();
    const { toast } = useToast();
    const [formData, setFormData] = React.useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
    });

    const handleSaveAttempt = () => {
        toast({
            title: "📱 Download Our Mobile App",
            description: "Profile updates are only available through our mobile application. Download the Hamro Rooms app to update your information.",
            duration: 5000,
        });
    };

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <OwnerSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Settings</h1>
                    <p className="text-gray-600">Manage your account and preferences</p>
                </div>

                <div className="max-w-2xl">
                    {/* Mobile App Notice */}
                    <Card className="p-6 border-none shadow-sm mb-6 bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold mb-1">Update via Mobile App</h3>
                                <p className="text-white/90 text-sm">
                                    Profile editing is available exclusively through our mobile application. Download the Hamro Rooms app to manage your account information.
                                </p>
                            </div>
                        </div>
                    </Card>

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
                                <p className="text-gray-600 capitalize">{user?.role}</p>
                                <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                                    <Smartphone className="w-4 h-4" />
                                    Use mobile app to change photo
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
                                    value={formData.name}
                                    disabled
                                    className="bg-gray-100 cursor-not-allowed"
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    <Mail className="w-4 h-4 inline mr-2" />
                                    Email Address
                                </label>
                                <Input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    className="bg-gray-100 cursor-not-allowed"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    <Phone className="w-4 h-4 inline mr-2" />
                                    Phone Number
                                </label>
                                <Input
                                    value={formData.phone}
                                    disabled
                                    className="bg-gray-100 cursor-not-allowed"
                                    placeholder="Not available"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    <MapPin className="w-4 h-4 inline mr-2" />
                                    Address
                                </label>
                                <Input
                                    value={formData.address}
                                    disabled
                                    className="bg-gray-100 cursor-not-allowed"
                                    placeholder="Not available"
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Button
                                onClick={handleSaveAttempt}
                                className="bg-[#7172f9] hover:bg-[#5f60d9]"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                Save Changes
                            </Button>
                            <Button variant="outline" disabled className="cursor-not-allowed">
                                Cancel
                            </Button>
                        </div>
                    </Card>

                    {/* Account Settings */}
                    <Card className="p-8 border-none shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Account Settings</h2>
                        <div className="space-y-4">
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={handleSaveAttempt}
                            >
                                Change Password
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={handleSaveAttempt}
                            >
                                Notification Preferences
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start text-red-600 hover:bg-red-50"
                                onClick={handleSaveAttempt}
                            >
                                Delete Account
                            </Button>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default OwnerSettingsPage;
