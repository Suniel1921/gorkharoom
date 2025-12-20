import React, { useState, useEffect } from 'react';
import { Users, Home, Clock, CheckCircle, XCircle, AlertTriangle, TrendingUp, Shield, Activity, Settings, LogOut, Database, BarChart3, Bell, Search, MessageSquare, ChevronRight, MoreVertical } from 'lucide-react';
import { Room } from '../types/room';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { useAuthStore } from '../store/authStore';
import { useRoomStore } from '../store/roomStore';
import { useToast } from '../hooks/use-toast';
import ModernRoomCard from '@/components/rooms/ModernRoomCard';
import RoomDetailsModal from '@/components/forms/RoomDetailsModal';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '../components/ui/sidebar';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { rooms, fetchAllRooms, updateRoomStatus, isLoading, error } = useRoomStore();
  const [selectedTab, setSelectedTab] = useState('pending');
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [roomToReject, setRoomToReject] = useState<string | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    fetchAllRooms();
  }, [fetchAllRooms]);

  const roomStats = {
    total: rooms.length,
    approved: rooms.filter(room => room.status === 'approved').length,
    pending: rooms.filter(room => room.status === 'pending').length,
    rejected: rooms.filter(room => room.status === 'rejected').length,
  };

  const userStats = {
    total: 150, // Mock data for now
    searchers: 120,
    owners: 25,
    admins: 5,
  };

  const filteredRooms = selectedTab === 'all'
    ? rooms
    : rooms.filter(room => room.status === selectedTab);

  const handleApproveRoom = async (roomId: string) => {
    try {
      await updateRoomStatus(roomId, 'approved');
      toast({
        title: "Room Approved ✅",
        description: "The room listing has been approved and is now live on the platform.",
      });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to approve room",
        variant: "destructive",
      });
    }
  };

  const handleRejectRoom = (roomId: string) => {
    setRoomToReject(roomId);
    setRejectionReason('');
    setIsRejectDialogOpen(true);
  };

  const handleSetPendingRoom = async (roomId: string) => {
    try {
      await updateRoomStatus(roomId, 'pending');
      toast({
        title: "Status Updated",
        description: "The room listing has been set back to pending review.",
      });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to update status",
        variant: "destructive",
      });
    }
  };

  const confirmRejectRoom = async () => {
    if (!roomToReject || !rejectionReason.trim()) {
      toast({
        title: "Error",
        description: "Please provide a reason for rejection.",
        variant: "destructive",
      });
      return;
    }

    try {
      await updateRoomStatus(roomToReject, 'rejected', rejectionReason);
      toast({
        title: "Room Rejected ❌",
        description: "The room listing has been rejected. The owner will be notified.",
        variant: "destructive",
      });
      setIsRejectDialogOpen(false);
      setRoomToReject(null);
      setRejectionReason('');
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to reject room",
        variant: "destructive",
      });
    }
  };

  const handleViewRoom = (room: Room) => {
    setSelectedRoom(room);
    setShowViewModal(true);
  };

  const totalRevenue = rooms.filter(r => r.status === 'approved').reduce((sum, room) => sum + room.price, 0);

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-[#f8f9ff]">
        <DashboardSidebar userRole="admin" stats={roomStats} />

        <SidebarInset className="flex-1 overflow-y-auto">
          {/* Top Navigation / Header */}
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/80 px-8 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="flex items-center space-x-4">
              <SidebarTrigger className="md:hidden" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Control Panel</h1>
                <p className="text-sm text-gray-500">Platform Management & Oversight</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="hidden lg:flex items-center space-x-2 bg-gray-100/50 rounded-2xl px-4 py-2.5 min-w-[400px] border border-gray-100 focus-within:border-[#7172f9]/30 focus-within:bg-white transition-all">
                <Search className="h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search properties, users, transactions..."
                  className="bg-transparent border-none outline-none text-sm flex-1"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-xl hover:bg-gray-100">
                  <Bell className="h-5 w-5 text-gray-600" />
                  {roomStats.pending > 0 && (
                    <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
                  )}
                </Button>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-gray-100">
                  <Settings className="h-5 w-5 text-gray-600" />
                </Button>

                <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

                <div className="flex items-center space-x-3 pl-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">System Administrator</p>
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
            {/* Critical Alerts */}
            {roomStats.pending > 0 && (
              <Card className="border border-amber-200 bg-gradient-to-r from-amber-500 to-orange-500 text-white animate-in slide-in-from-left-8 duration-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                        <AlertTriangle className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">Action Required: {roomStats.pending} Pending Reviews</h3>
                        <p className="text-white/80 text-sm">New property listings are waiting for your approval to go live.</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => setSelectedTab('pending')}
                      className="bg-white text-amber-600 hover:bg-white/90 font-bold px-6 h-11 rounded-xl border border-white/20 transition-all hover:scale-105"
                    >
                      Review Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Listings', value: roomStats.total, icon: Home, color: 'text-[#7172f9]', bg: 'bg-[#7172f9]/10', sub: 'Properties on platform' },
                { label: 'Active Listings', value: roomStats.approved, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-500/10', sub: 'Live and searchable' },
                { label: 'Total Users', value: userStats.total, icon: Users, color: 'text-purple-600', bg: 'bg-purple-500/10', sub: 'Registered accounts' },
                { label: 'Revenue Potential', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-500/10', sub: 'Approved listings value' },
              ].map((stat, i) => (
                <Card key={i} className="relative overflow-hidden border border-gray-100 group animate-in zoom-in-95 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-4 w-4 text-gray-400" />
                      </Button>
                    </div>
                    <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
                    <div className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</div>
                    <p className="text-xs text-gray-400 mt-2 flex items-center">
                      <Activity className="h-3 w-3 mr-1 text-emerald-500" />
                      {stat.sub}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Section */}
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Listings Management</h2>
                  <p className="text-sm text-gray-500">Review and moderate platform content</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Button variant="outline" className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50">
                    Export Data
                  </Button>
                  <Button className="bg-[#7172f9] hover:bg-[#5e5fdf] text-white rounded-xl border border-[#7172f9]/20">
                    Platform Settings
                  </Button>
                </div>
              </div>

              <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                <TabsList className="bg-transparent h-auto p-0 space-x-6 mb-8 border-b border-gray-200 w-full justify-start rounded-none">
                  {[
                    { id: 'pending', label: 'Pending', icon: Clock, count: roomStats.pending },
                    { id: 'approved', label: 'Approved', icon: CheckCircle, count: roomStats.approved },
                    { id: 'rejected', label: 'Rejected', icon: XCircle, count: roomStats.rejected },
                    { id: 'all', label: 'All Listings', icon: Database, count: roomStats.total },
                  ].map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#7172f9] data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 pb-4 text-sm font-semibold text-gray-500 data-[state=active]:text-[#7172f9] transition-all"
                    >
                      <div className="flex items-center space-x-2">
                        <tab.icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                        <Badge className={`ml-2 ${selectedTab === tab.id ? 'bg-[#7172f9] text-white' : 'bg-gray-100 text-gray-500'} border-none`}>
                          {tab.count}
                        </Badge>
                      </div>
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
                          showStatus={true}
                          onView={handleViewRoom}
                          onApprove={handleApproveRoom}
                          onReject={handleRejectRoom}
                          onSetPending={handleSetPendingRoom}
                          userRole="admin"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-100 animate-in zoom-in-95 duration-700">
                      <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                        <div className="absolute inset-0 bg-[#7172f9]/10 blur-xl rounded-full animate-pulse"></div>
                        <Shield className="h-12 w-12 text-gray-400 relative z-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        No {selectedTab} listings
                      </h3>
                      <p className="text-gray-500 mb-8 max-w-md mx-auto">
                        {selectedTab === 'pending'
                          ? 'All room listings have been reviewed. The platform is up to date!'
                          : `There are currently no ${selectedTab} listings to display.`}
                      </p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </main>
        </SidebarInset>
      </div>

      <RoomDetailsModal
        room={selectedRoom}
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedRoom(null);
        }}
      />

      <Dialog open={isRejectDialogOpen} onOpenChange={setIsRejectDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Reject Listing</DialogTitle>
            <DialogDescription className="text-gray-500">
              Please provide a reason for rejecting this listing. This will be shown to the property owner.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              placeholder="e.g., Images are unclear, Price is too high for the area, etc."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="min-h-[120px] rounded-2xl border-gray-100 focus:border-[#7172f9]/30 focus:ring-[#7172f9]/10 resize-none"
            />
          </div>
          <DialogFooter className="flex space-x-3 sm:justify-end">
            <Button
              variant="ghost"
              onClick={() => setIsRejectDialogOpen(false)}
              className="rounded-xl font-bold text-gray-500 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmRejectRoom}
              className="bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold px-6 shadow-lg shadow-red-500/20"
            >
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default AdminDashboard;
