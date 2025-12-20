import React, { useState, useEffect } from 'react';
import {
  Plus,
  Home,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  TrendingUp,
  MapPin,
  Settings,
  LogOut,
  Bell,
  Search,
  ChevronRight,
  Filter,
  LayoutGrid,
  List,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Building2,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { Room } from '../types/room';
import { useAuthStore } from '../store/authStore';
import { useRoomStore } from '../store/roomStore';
import ModernRoomCard from '../components/rooms/ModernRoomCard';
import AddRoomForm from '../components/forms/AddRoomForm';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { toast } from '@/hooks/use-toast';
import RoomDetailsModal from '@/components/forms/RoomDetailsModal';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '../components/ui/sidebar';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart';

const OwnerDashboard: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { rooms, fetchOwnerRooms, createRoom, updateRoom, isLoading, error } = useRoomStore();
  const [selectedTab, setSelectedTab] = useState('all');
  const [showAddRoomForm, setShowAddRoomForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab');
    const action = urlParams.get('action');

    if (tab && ['all', 'approved', 'pending', 'rejected'].includes(tab)) {
      setSelectedTab(tab);
    }

    if (action === 'add') {
      setShowAddRoomForm(true);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchOwnerRooms();
    }
  }, [user, fetchOwnerRooms]);

  const roomStats = {
    total: rooms.length,
    approved: rooms.filter(room => room.status === 'approved').length,
    pending: rooms.filter(room => room.status === 'pending').length,
    rejected: rooms.filter(room => room.status === 'rejected').length,
  };

  const filteredRooms =
    selectedTab === 'all' ? rooms : rooms.filter(room => room.status === selectedTab);

  const handleViewRoom = (room: Room) => {
    setSelectedRoom(room);
    setShowViewModal(true);
  };

  const handleEditRoom = (room: Room) => {
    setSelectedRoom(room);
    setShowAddRoomForm(true);
  };

  const handleAddRoom = () => {
    setSelectedRoom(null);
    setShowAddRoomForm(true);
  };

  const handleAddRoomSubmit = async (submitData: any) => {
    const { imageFiles, id, ...roomData } = submitData;
    const formData = new FormData();
    formData.append('title', roomData.title);
    formData.append('description', roomData.description);
    formData.append('price', roomData.price.toString());
    formData.append('roomType', roomData.roomType);
    formData.append('location', JSON.stringify({
      city: roomData.city,
      area: roomData.area,
      address: roomData.address,
      landmarks: roomData.landmarks || [],
      googleMapsLink: roomData.googleMapsLink || '',
      coordinates: roomData.coordinates || null
    }));
    formData.append('features', JSON.stringify({ furnished: roomData.furnished, parking: roomData.parking, wifi: roomData.wifi, kitchen: roomData.kitchen, washroom: roomData.washroom }));
    formData.append('availability', JSON.stringify({ availableFrom: roomData.availableFrom, minStay: roomData.minStay }));
    formData.append('preferences', JSON.stringify({ gender: roomData.gender, profession: roomData.profession, smokingAllowed: roomData.smokingAllowed, petsAllowed: roomData.petsAllowed }));
    formData.append('amenities', JSON.stringify(roomData.amenities));
    formData.append('ownerPhone', roomData.ownerPhone);

    if (imageFiles && imageFiles.length > 0) {
      imageFiles.forEach((file: File) => {
        formData.append('images', file);
      });
    }

    try {
      if (id) {
        await updateRoom(id, formData);
        toast({ title: 'Success', description: 'Room updated successfully' });
      } else {
        await createRoom(formData);
        toast({ title: 'Success', description: 'Room added successfully' });
      }
      setShowAddRoomForm(false);
      setSelectedRoom(null);
    } catch (err: any) {
      console.error('Error processing room:', err);
      toast({ title: 'Error', description: err.message || 'Failed to process room', variant: 'destructive' });
    }
  };


  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-[#f8f9ff]">
        <DashboardSidebar userRole="owner" stats={roomStats} />

        <SidebarInset className="flex-1 overflow-y-auto">
          {/* Top Navigation / Header */}
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/80 px-8 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="flex items-center space-x-4">
              <SidebarTrigger className="md:hidden" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-sm text-gray-500">Welcome back, {user?.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="hidden lg:flex items-center space-x-2 bg-gray-100/50 rounded-2xl px-4 py-2.5 min-w-[300px] border border-gray-100 focus-within:border-[#7172f9]/30 focus-within:bg-white transition-all">
                <Search className="h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search properties, tenants..."
                  className="bg-transparent border-none outline-none text-sm flex-1"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-xl hover:bg-gray-100">
                  <Bell className="h-5 w-5 text-gray-600" />
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
                </Button>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-gray-100">
                  <MessageSquare className="h-5 w-5 text-gray-600" />
                </Button>

                <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

                <div className="flex items-center space-x-3 pl-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">Property Owner</p>
                  </div>
                  <Avatar className="h-10 w-10 ring-2 ring-[#7172f9]/10 shadow-md">
                    <AvatarImage src={user?.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white font-bold">
                      {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </header>

          <main className="p-8 space-y-8 animate-in fade-in duration-1000">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Properties', value: roomStats.total, icon: Building2, color: 'text-[#7172f9]', bg: 'bg-[#7172f9]/10', sub: 'Total listings' },
                { label: 'Active Listings', value: roomStats.approved, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-500/10', sub: 'Live on platform' },
                { label: 'Pending Review', value: roomStats.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-500/10', sub: 'Awaiting approval' },
              ].map((stat, i) => (
                <Card key={i} className="relative overflow-hidden border border-gray-100 group animate-in zoom-in-95 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
                    <div className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</div>
                    <p className="text-xs text-gray-400 mt-2 flex items-center">
                      {stat.sub}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex items-center justify-between animate-in slide-in-from-bottom-4 duration-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Properties</h2>
                <p className="text-sm text-gray-500">Manage and monitor your listings</p>
              </div>
              <Button
                onClick={handleAddRoom}
                className="bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white border border-[#7172f9]/20 px-6 h-12 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Property
              </Button>
            </div>

            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                <TabsList className="bg-transparent h-auto p-0 space-x-6 mb-8 border-b border-gray-200 w-full justify-start rounded-none">
                  {['all', 'approved', 'pending', 'rejected'].map((tab) => (
                    <TabsTrigger
                      key={tab}
                      value={tab}
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#7172f9] data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 pb-4 text-sm font-semibold text-gray-500 data-[state=active]:text-[#7172f9] transition-all"
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      <Badge className={`ml-2 ${selectedTab === tab ? 'bg-[#7172f9] text-white' : 'bg-gray-100 text-gray-500'} border-none`}>
                        {tab === 'all' ? roomStats.total : roomStats[tab as keyof typeof roomStats]}
                      </Badge>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <TabsContent value={selectedTab} className="mt-0">
                  {filteredRooms.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                      {filteredRooms.map(room => (
                        <ModernRoomCard
                          key={room.id}
                          room={room}
                          onView={handleViewRoom}
                          onEdit={handleEditRoom}
                          userRole="owner"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-100 animate-in zoom-in-95 duration-700">
                      <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                        <div className="absolute inset-0 bg-[#7172f9]/10 blur-xl rounded-full animate-pulse"></div>
                        <Home className="h-12 w-12 text-gray-400 relative z-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {selectedTab === 'all' ? 'No properties yet' : `No ${selectedTab} properties`}
                      </h3>
                      <p className="text-gray-500 mb-8 max-w-md mx-auto">
                        {selectedTab === 'all'
                          ? 'Start building your property portfolio by listing your first room on the platform.'
                          : `You don't have any ${selectedTab} properties at the moment.`}
                      </p>
                      {selectedTab === 'all' && (
                        <Button
                          onClick={handleAddRoom}
                          className="bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white border border-[#7172f9]/20 px-8 h-12 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95"
                        >
                          <Plus className="h-5 w-5 mr-2" />
                          List Your First Property
                        </Button>
                      )}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </main>
        </SidebarInset>
      </div>

      {
        showAddRoomForm && (
          <AddRoomForm
            onClose={() => {
              setShowAddRoomForm(false);
              setSelectedRoom(null);
            }}
            onSubmit={handleAddRoomSubmit}
            room={selectedRoom}
          />
        )
      }

      <RoomDetailsModal
        room={selectedRoom}
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedRoom(null);
        }}
      />
    </SidebarProvider >
  );
};

export default OwnerDashboard;