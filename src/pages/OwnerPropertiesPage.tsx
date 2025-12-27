import React, { useEffect } from 'react';
import { useRoomStore } from '../store/roomStore';
import { useNavigate } from 'react-router-dom';
import OwnerSidebar from '../components/layout/OwnerSidebar';
import ModernRoomCard from '../components/rooms/ModernRoomCard';
import { Room } from '../types/room';
import { Search, Filter, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const OwnerPropertiesPage: React.FC = () => {
    const navigate = useNavigate();
    const { rooms, fetchOwnerRooms, isLoading } = useRoomStore();
    const [searchQuery, setSearchQuery] = React.useState('');
    const [statusFilter, setStatusFilter] = React.useState('all');

    useEffect(() => {
        fetchOwnerRooms();
    }, [fetchOwnerRooms]);

    const filteredRooms = rooms.filter(room => {
        const matchesSearch = room.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || room.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleViewRoom = (room: Room) => {
        const slug = (room as any).slug || room.id;
        navigate(`/room-detailed/${slug}`);
    };

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <OwnerSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">All Properties</h1>
                    <p className="text-gray-600">Manage and view all your property listings</p>
                </div>

                {/* Filters */}
                <div className="flex gap-4 mb-8">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                            placeholder="Search properties..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button
                        onClick={() => navigate('/owner-dashboard/add-room')}
                        className="bg-[#7172f9] hover:bg-[#5f60d9]"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Add Property
                    </Button>
                </div>

                {/* Properties Grid */}
                {isLoading ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 border-4 border-[#7172f9] border-t-transparent rounded-full animate-spin mx-auto"></div>
                    </div>
                ) : filteredRooms.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRooms.map((room) => (
                            <ModernRoomCard
                                key={room.id}
                                room={room}
                                onView={handleViewRoom}
                                userRole="owner"
                                showStatus={true}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">No properties found</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default OwnerPropertiesPage;
