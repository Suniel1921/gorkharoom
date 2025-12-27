import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoomStore } from '../store/roomStore';
import { useAuthStore } from '../store/authStore';
import AdminSidebar from '../components/layout/AdminSidebar';
import {
  Home,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { cn } from '@/lib/utils';
import { Room } from '../types/room';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from '@/hooks/use-toast';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, userStats, fetchUserStats } = useAuthStore();
  const { rooms, fetchAllRoomsAdmin, updateRoomStatus, isLoading } = useRoomStore();
  const { toast } = useToast();
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchAllRoomsAdmin();
    fetchUserStats();
  }, [fetchAllRoomsAdmin, fetchUserStats]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalRooms = rooms.length;
    const pendingRooms = rooms.filter(r => r.status === 'pending').length;
    const approvedRooms = rooms.filter(r => r.status === 'approved').length;
    const rejectedRooms = rooms.filter(r => r.status === 'rejected').length;
    const totalUsers = userStats?.totalUsers || 0;
    const totalOwners = userStats?.ownerCount || 0;

    return {
      totalRooms,
      pendingRooms,
      approvedRooms,
      rejectedRooms,
      totalUsers,
      totalOwners
    };
  }, [rooms, userStats]);

  // Chart data
  const chartData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, index) => ({
      month,
      rooms: 10 + index * 5 + Math.floor(Math.random() * 8),
      users: 50 + index * 10 + Math.floor(Math.random() * 15),
    }));
  }, []);

  const handleStatusChange = async (roomId: string, newStatus: string) => {
    if (newStatus === 'rejected') {
      setSelectedRoomId(roomId);
      setRejectDialogOpen(true);
      return;
    }

    const result = await updateRoomStatus(roomId, newStatus as any);
    if (result.success) {
      toast({
        title: "Status Updated",
        description: `Property status changed to ${newStatus}`,
        duration: 3000,
      });
      await fetchAllRoomsAdmin();
    } else {
      toast({
        title: "Error",
        description: result.message || "Failed to update status",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const confirmRejectRoom = async () => {
    if (!selectedRoomId) return;

    const result = await updateRoomStatus(selectedRoomId, 'rejected', rejectionReason);
    if (result.success) {
      toast({
        title: "Room Rejected",
        description: "The property has been rejected",
        duration: 3000,
      });
      await fetchAllRoomsAdmin();
      setRejectDialogOpen(false);
      setRejectionReason('');
      setSelectedRoomId(null);
    } else {
      toast({
        title: "Error",
        description: result.message || "Failed to reject room",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'approved':
        return { color: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200', label: 'Approved', icon: CheckCircle };
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200', label: 'Pending', icon: Clock };
      case 'rejected':
        return { color: 'bg-red-100 text-red-700 hover:bg-red-200', label: 'Rejected', icon: XCircle };
      default:
        return { color: 'bg-gray-100 text-gray-700 hover:bg-gray-200', label: status, icon: Clock };
    }
  };

  if (isLoading) {
    return (
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1 ml-64 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#7172f9] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-semibold">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Manage properties, users, and platform settings
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#7172f9]/10 rounded-xl">
                <Home className="w-6 h-6 text-[#7172f9]" />
              </div>
              <span className="text-emerald-600 text-sm font-bold">+15%</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Total Properties</p>
              <p className="text-3xl font-black text-gray-900">{stats.totalRooms}</p>
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-yellow-600 text-sm font-bold">{stats.pendingRooms} new</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Pending Approval</p>
              <p className="text-3xl font-black text-gray-900">{stats.pendingRooms}</p>
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-emerald-600 text-sm font-bold">Active</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Approved</p>
              <p className="text-3xl font-black text-gray-900">{stats.approvedRooms}</p>
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-purple-600 text-sm font-bold">+{stats.totalOwners} owners</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Total Users</p>
              <p className="text-3xl font-black text-gray-900">{stats.totalUsers}</p>
            </div>
          </Card>
        </div>

        {/* Growth Chart */}
        <Card className="p-6 border-none shadow-sm mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Platform Growth</h3>
              <p className="text-sm text-gray-500 mt-1">Properties & Users over time</p>
            </div>
            <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRooms" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7172f9" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7172f9" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Area type="monotone" dataKey="rooms" stroke="#7172f9" fillOpacity={1} fill="url(#colorRooms)" name="Properties" />
              <Area type="monotone" dataKey="users" stroke="#10b981" fillOpacity={1} fill="url(#colorUsers)" name="Users" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Room Management Table */}
        <Card className="p-6 border-none shadow-sm">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900">Property Management</h3>
            <p className="text-sm text-gray-500 mt-1">Approve or reject property listings</p>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rooms.map((room) => {
                  const statusConfig = getStatusConfig(room.status);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <TableRow key={room.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={room.images?.[0]?.url || 'https://via.placeholder.com/60x60'}
                            alt={room.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{room.title.slice(0, 30)}</p>
                            <p className="text-xs text-gray-500">{room.location.city}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-sm">{room.ownerName}</p>
                        <p className="text-xs text-gray-500">{room.ownerPhone}</p>
                      </TableCell>
                      <TableCell className="font-medium text-sm">{room.roomType}</TableCell>
                      <TableCell className="font-bold text-[#7172f9]">₹{room.price.toLocaleString()}</TableCell>
                      <TableCell>
                        <Select
                          value={room.status}
                          onValueChange={(value) => handleStatusChange(room.id, value)}
                        >
                          <SelectTrigger className={cn("w-[130px] font-semibold border-none shadow-none focus:ring-0", statusConfig.color)}>
                            <SelectValue>
                              <div className="flex items-center gap-1">
                                <StatusIcon className="w-3 h-3" />
                                {statusConfig.label}
                              </div>
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate(`/room-detailed/${(room as any).slug || room.id}`)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </Card>
      </main>

      {/* Rejection Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Property</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this property. This will be shown to the owner.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Enter rejection reason..."
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            rows={4}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={confirmRejectRoom}
              disabled={!rejectionReason.trim()}
            >
              Reject Property
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
