import React, { useEffect, useState } from 'react';
import AdminSidebar from '../components/layout/AdminSidebar';
import { useAuthStore } from '../store/authStore';
import {
    Users,
    Search,
    Shield,
    User,
    Mail,
    Phone,
    CheckCircle,
    XCircle,
    Smartphone,
    Monitor,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useToast } from '@/hooks/use-toast';

const AdminUsersPage: React.FC = () => {
    const { users, userStats, fetchUserStats, fetchAllUsers, updateUserStatus } = useAuthStore();
    const { toast } = useToast();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUserStats();
        fetchAllUsers();
    }, [fetchUserStats, fetchAllUsers]);

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSuspendUser = async (userId: string, currentStatus: string) => {
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
        const result = await updateUserStatus(userId, newStatus);

        if (result.success) {
            toast({
                title: newStatus === 'suspended' ? "User Suspended" : "User Activated",
                description: `User has been ${newStatus === 'suspended' ? 'suspended' : 'activated'} successfully`,
                duration: 3000,
            });
            await fetchAllUsers();
        } else {
            toast({
                title: "Error",
                description: result.message || "Failed to update user status",
                variant: "destructive",
                duration: 3000,
            });
        }
    };

    const getRoleBadge = (role: string) => {
        switch (role) {
            case 'admin':
                return <Badge className="bg-purple-100 text-purple-700 font-semibold"><Shield className="w-3 h-3 mr-1" />Admin</Badge>;
            case 'owner':
                return <Badge className="bg-blue-100 text-blue-700 font-semibold"><User className="w-3 h-3 mr-1" />Owner</Badge>;
            case 'seeker':
                return <Badge className="bg-green-100 text-green-700 font-semibold"><Users className="w-3 h-3 mr-1" />Seeker</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-700">{role}</Badge>;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active':
                return <Badge className="bg-emerald-100 text-emerald-700 font-semibold"><CheckCircle className="w-3 h-3 mr-1" />Active</Badge>;
            case 'suspended':
                return <Badge className="bg-red-100 text-red-700 font-semibold"><XCircle className="w-3 h-3 mr-1" />Suspended</Badge>;
            case 'pending':
                return <Badge className="bg-yellow-100 text-yellow-700 font-semibold">Pending</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-700 capitalize">{status}</Badge>;
        }
    };

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">User Management</h1>
                    <p className="text-gray-600">Manage all users on the platform</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-[#7172f9]/10 rounded-xl">
                                <Users className="w-6 h-6 text-[#7172f9]" />
                            </div>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">Total Users</p>
                            <p className="text-3xl font-black text-gray-900">{userStats?.totalUsers || users.length}</p>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-blue-100 rounded-xl">
                                <User className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">Room Owners</p>
                            <p className="text-3xl font-black text-gray-900">
                                {userStats?.ownerCount || users.filter(u => u.role === 'owner').length}
                            </p>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-green-100 rounded-xl">
                                <Users className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">Room Seekers</p>
                            <p className="text-3xl font-black text-gray-900">
                                {userStats?.seekers || users.filter(u => u.role === 'seeker').length}
                            </p>
                        </div>
                    </Card>
                </div>

                {/* Search */}
                <Card className="p-6 border-none shadow-sm mb-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            type="text"
                            placeholder="Search users by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </Card>

                {/* Users Table */}
                <Card className="p-6 border-none shadow-sm">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-900">All Users</h3>
                        <p className="text-sm text-gray-500 mt-1">{filteredUsers.length} users found</p>
                    </div>

                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Phone</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Devices</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredUsers.map((user) => (
                                    <TableRow key={user.id || user._id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-10 w-10">
                                                    <AvatarImage src={user.avatar} alt={user.name} />
                                                    <AvatarFallback className="bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white">
                                                        {user.name.charAt(0).toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                                                    <p className="text-xs text-gray-500">ID: {user.id || user._id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm">{user.email}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Phone className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm">{user.phoneNumber || user.phone || 'N/A'}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-col gap-1">
                                                {user.devices && user.devices.length > 0 ? (
                                                    user.devices.slice(0, 2).map((device, idx) => (
                                                        <div key={idx} className="flex items-center gap-1 text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded w-fit">
                                                            {device.platform === 'web' ? <Monitor className="w-3 h-3" /> : <Smartphone className="w-3 h-3" />}
                                                            <span className="truncate max-w-[80px]">{device.model}</span>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <span className="text-xs text-gray-400 italic">No device info</span>
                                                )}
                                                {user.devices && user.devices.length > 2 && (
                                                    <span className="text-[9px] text-gray-400">+{user.devices.length - 2} more</span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {getStatusBadge(user.accountStatus || 'active')}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                {user.role !== 'admin' && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className={user.accountStatus === 'suspended' ? 'text-green-600' : 'text-red-600'}
                                                        onClick={() => handleSuspendUser(user.id || user._id || '', user.accountStatus || 'active')}
                                                    >
                                                        {user.accountStatus === 'suspended' ? 'Activate' : 'Suspend'}
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </Card>
            </main>
        </div>
    );
};

export default AdminUsersPage;
