import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoomStore } from '../store/roomStore';
import AdminSidebar from '../components/layout/AdminSidebar';
import {
    Eye,
    Edit,
    Trash2,
    CheckCircle,
    XCircle,
    Search,
    Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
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

const AdminPropertiesPage: React.FC = () => {
    const navigate = useNavigate();
    const { rooms, fetchAllRoomsAdmin, updateRoomStatus, deleteRoom, isLoading } = useRoomStore();
    const { toast } = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
    const [rejectionReason, setRejectionReason] = useState('');

    useEffect(() => {
        fetchAllRoomsAdmin();
    }, [fetchAllRoomsAdmin]);

    const filteredRooms = rooms.filter(room => {
        const matchesSearch = room.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            room.location.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || room.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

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

    const handleDeleteRoom = async (roomId: string) => {
        if (confirm('Are you sure you want to permanently delete this property?')) {
            const result = await deleteRoom(roomId);
            if (result.success) {
                toast({
                    title: "Property Deleted",
                    description: "The property has been permanently removed",
                    duration: 3000,
                });
            } else {
                toast({
                    title: "Error",
                    description: result.message || "Failed to delete property",
                    variant: "destructive",
                    duration: 3000,
                });
            }
        }
    };

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'approved':
                return { color: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200', label: 'Approved', icon: CheckCircle };
            case 'pending':
                return { color: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200', label: 'Pending', icon: XCircle };
            case 'rejected':
                return { color: 'bg-red-100 text-red-700 hover:bg-red-200', label: 'Rejected', icon: XCircle };
            default:
                return { color: 'bg-gray-100 text-gray-700 hover:bg-gray-200', label: status, icon: XCircle };
        }
    };

    if (isLoading) {
        return (
            <div className="flex">
                <AdminSidebar />
                <div className="flex-1 ml-64 flex items-center justify-center min-h-screen">
                    <div className="w-16 h-16 border-4 border-[#7172f9] border-t-transparent rounded-full animate-spin"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Property Management</h1>
                    <p className="text-gray-600">Manage all properties on the platform</p>
                </div>

                {/* Filters */}
                <Card className="p-6 border-none shadow-sm mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                type="text"
                                placeholder="Search by property name or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full md:w-48">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="approved">Approved</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </Card>

                {/* Properties Table */}
                <Card className="p-6 border-none shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">All Properties</h3>
                            <p className="text-sm text-gray-500 mt-1">{filteredRooms.length} properties found</p>
                        </div>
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
                                {filteredRooms.map((room) => {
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
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-red-600 hover:bg-red-50"
                                                        onClick={() => handleDeleteRoom(room.id)}
                                                    >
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

            {/* Rejection Dialog */}
            <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Reject Property</DialogTitle>
                        <DialogDescription>
                            Provide a reason for rejecting this property. This will be shown to the owner.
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

export default AdminPropertiesPage;
