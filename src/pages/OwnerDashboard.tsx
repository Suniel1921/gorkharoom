import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoomStore } from '../store/roomStore';
import { useAuthStore } from '../store/authStore';
import OwnerSidebar from '../components/layout/OwnerSidebar';
import {
  Home,
  TrendingUp,
  Clock,
  CheckCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  MessageSquare,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Room } from '../types/room';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { useToast } from '@/hooks/use-toast';

const OwnerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { rooms, fetchOwnerRooms, isLoading, deleteRoom, toggleAvailability } = useRoomStore();
  const { toast } = useToast();
  const [roomVisibility, setRoomVisibility] = React.useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchOwnerRooms();
  }, [fetchOwnerRooms]);

  useEffect(() => {
    // Initialize visibility state from rooms
    const initialVisibility: Record<string, boolean> = {};
    rooms.forEach(room => {
      // Check if room has availability.available property, otherwise use status
      initialVisibility[room.id] = room.availability?.available ?? (room.status === 'approved');
    });
    setRoomVisibility(initialVisibility);
  }, [rooms]);

  const handleToggleVisibility = async (roomId: string, currentState: boolean) => {
    // Optimistically update UI
    setRoomVisibility(prev => ({
      ...prev,
      [roomId]: !currentState
    }));

    // Call backend API
    const result = await toggleAvailability(roomId);

    if (result.success) {
      toast({
        title: !currentState ? "Room Enabled" : "Room Disabled",
        description: !currentState
          ? "This room is now visible to potential renters"
          : "This room has been hidden from search results",
        duration: 3000,
      });
      // Refresh rooms to get updated state from backend
      await fetchOwnerRooms();
    } else {
      // Revert optimistic update on failure
      setRoomVisibility(prev => ({
        ...prev,
        [roomId]: currentState
      }));
      toast({
        title: "Error",
        description: result.message || "Failed to update room visibility",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  // Calculate dynamic stats
  const stats = useMemo(() => {
    const totalProperties = rooms.length;
    const activeListings = rooms.filter(r => r.status === 'approved').length;
    const pendingApproval = rooms.filter(r => r.status === 'pending').length;
    const totalViews = rooms.reduce((sum, room) => sum + (room.views || 0), 0);
    const avgViews = totalProperties > 0 ? Math.floor(totalViews / totalProperties) : 0;
    const rejectedCount = rooms.filter(r => r.status === 'rejected').length;

    return {
      totalProperties,
      activeListings,
      pendingApproval,
      totalViews,
      avgViews,
      rejectedCount
    };
  }, [rooms]);

  // Featured property (highest viewed)
  const featuredProperty = useMemo(() => {
    return [...rooms].sort((a, b) => (b.views || 0) - (a.views || 0))[0];
  }, [rooms]);

  // Top performing properties
  const topProperties = useMemo(() => {
    return [...rooms]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map(room => ({
        ...room,
        inquiries: Math.floor((room.views || 0) * 0.15) + Math.floor(Math.random() * 5),
      }));
  }, [rooms]);

  // Generate chart data
  const chartData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();

    return months.slice(0, currentMonth + 1).map((month, index) => {
      const baseInquiries = 40 + (index * 8);
      const baseVisits = 200 + (index * 30);

      return {
        month,
        inquiries: baseInquiries + Math.floor(Math.random() * 15),
        visits: baseVisits + Math.floor(Math.random() * 50),
      };
    });
  }, []);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'approved':
        return { color: 'bg-emerald-100 text-emerald-700', label: 'Available', icon: CheckCircle };
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-700', label: 'Pending', icon: Clock };
      case 'rejected':
        return { color: 'bg-red-100 text-red-700', label: 'Rejected', icon: XCircle };
      default:
        return { color: 'bg-gray-100 text-gray-700', label: status, icon: Clock };
    }
  };

  if (isLoading) {
    return (
      <div className="flex">
        <OwnerSidebar />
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
      <OwnerSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-xl">
                <MessageSquare className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-emerald-600 text-sm font-bold">+12%</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Total Inquiries</p>
              <p className="text-3xl font-black text-gray-900">{stats.totalViews}</p>
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Eye className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-emerald-600 text-sm font-bold">+12%</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Average Views</p>
              <p className="text-3xl font-black text-gray-900">{stats.avgViews}</p>
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#7172f9]/10 rounded-xl">
                <CheckCircle className="w-6 h-6 text-[#7172f9]" />
              </div>
              <span className="text-red-600 text-sm font-bold">+12%</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Active Listing</p>
              <p className="text-3xl font-black text-gray-900">{stats.activeListings}</p>
            </div>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <Home className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-emerald-600 text-sm font-bold">+12%</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">Total Properties</p>
              <p className="text-3xl font-black text-gray-900">{stats.totalProperties}</p>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Performance Chart */}
          <Card className="lg:col-span-2 p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Performance</h3>
                <p className="text-sm text-gray-500 mt-1">Inquiries & Visit Metrics</p>
              </div>
              <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium">
                <option>Monthly</option>
                <option>Weekly</option>
                <option>Yearly</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorInquiries" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7172f9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7172f9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  stroke="#f97316"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorInquiries)"
                  name="Inquiries"
                />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stroke="#7172f9"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorVisits)"
                  name="Visits"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Featured Property */}
          {featuredProperty && (
            <Card className="p-0 border-none shadow-sm overflow-hidden">
              <div className="relative h-48">
                <img
                  src={featuredProperty.images?.[0]?.url || 'https://via.placeholder.com/400x300'}
                  alt={featuredProperty.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-[#7172f9] text-white font-bold">Top Property</Badge>
                </div>
              </div>
              <div className="p-5">
                <h4 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{featuredProperty.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{featuredProperty.roomType}</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.activeListings}</p>
                    <p className="text-xs text-gray-500">Available</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.rejectedCount}</p>
                    <p className="text-xs text-gray-500">Booked</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{featuredProperty.views || 0}</p>
                    <p className="text-xs text-gray-500">Views</p>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Top Performing Properties */}
        <Card className="p-6 border-none shadow-sm mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Top Performing Properties</h3>
          <div className="space-y-4">
            {topProperties.map((property, index) => (
              <div key={property.id} className="flex items-center gap-4">
                <div className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm",
                  index === 0 ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white" :
                    index === 1 ? "bg-gradient-to-br from-gray-300 to-gray-400 text-white" :
                      index === 2 ? "bg-gradient-to-br from-orange-300 to-orange-400 text-white" :
                        "bg-gray-100 text-gray-700"
                )}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate text-sm">{property.title}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {property.views || 0} views
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" />
                      {property.inquiries} inquiries
                    </span>
                  </div>
                </div>
                <div className="w-32">
                  <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] h-full rounded-full"
                      style={{ width: `${Math.min(((property.views || 0) / 500) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Active Listing Table */}
        <Card className="p-6 border-none shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Active Listing</h3>
              <p className="text-sm text-gray-500 mt-1">Your property portfolio</p>
            </div>
            <Button
              onClick={() => navigate('/owner-dashboard/add-room')}
              className="bg-[#7172f9] hover:bg-[#5f60d9]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Price/Night</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rooms.slice(0, 5).map((room) => {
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
                      <TableCell className="font-medium text-sm">{room.roomType}</TableCell>
                      <TableCell className="font-bold text-[#7172f9]">₹{room.price.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={cn("font-semibold", statusConfig.color)}>
                          {statusConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={roomVisibility[room.id] ?? false}
                            onCheckedChange={() => handleToggleVisibility(room.id, roomVisibility[room.id] ?? false)}
                          />
                          <span className="text-xs text-gray-500">
                            {roomVisibility[room.id] ? 'Visible' : 'Hidden'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => navigate(`/room-detailed/${(room as any).slug || room.id}`)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600" onClick={() => deleteRoom(room.id)}>
                            <Trash2 className="w-4 h-4" />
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
    </div>
  );
};

export default OwnerDashboard;