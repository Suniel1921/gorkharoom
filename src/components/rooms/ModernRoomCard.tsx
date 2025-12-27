// frontend/src/components/rooms/ModernRoomCard.tsx
import React, { useState } from 'react';
import { MapPin, User, Wifi, Car, Heart, Share, Eye, Edit3, Trash2, CheckCircle2, Clock, XCircle, Home, ChevronLeft, ChevronRight } from 'lucide-react';
import { Room } from '../../types/room';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface ModernRoomCardProps {
  room: Room;
  onView?: (room: Room) => void;
  onEdit?: (room: Room) => void;
  onDelete?: (roomId: string) => void;
  userRole?: 'searcher' | 'owner' | 'admin';
  showStatus?: boolean;
  onApprove?: (roomId: string) => void;
  onReject?: (roomId: string) => void;
  onSetPending?: (roomId: string) => void;
}

const ModernRoomCard: React.FC<ModernRoomCardProps> = ({
  room,
  onView,
  onEdit,
  onDelete,
  userRole = 'searcher',
  showStatus = false,
  onApprove,
  onReject,
  onSetPending,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'approved':
        return { icon: CheckCircle2, color: 'bg-emerald-500', text: 'Active', bg: 'bg-emerald-50' };
      case 'pending':
        return { icon: Clock, color: 'bg-amber-500', text: 'Pending', bg: 'bg-amber-50' };
      case 'rejected':
        return { icon: XCircle, color: 'bg-red-500', text: 'Rejected', bg: 'bg-red-50' };
      default:
        return { icon: Clock, color: 'bg-gray-500', text: status, bg: 'bg-gray-50' };
    }
  };

  const statusConfig = getStatusConfig(room.status);

  return (
    <Card className="group overflow-hidden border border-gray-100 bg-white hover:border-[#7172f9]/30 transition-all duration-500 hover:-translate-y-2 rounded-[2.5rem]">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden group/image">
        {room.images && room.images.length > 0 ? (
          <>
            <img
              src={room.images[currentImageIndex]?.url || room.images[0]?.url}
              alt={room.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/800x600?text=No+Image';
              }}
            />

            {/* Carousel Arrows */}
            {room.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(prev => prev === 0 ? room.images.length - 1 : prev - 1);
                  }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1.5 rounded-full opacity-0 group-hover/image:opacity-100 transition-opacity z-10"
                >
                  <ChevronLeft size={16} className="text-black" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(prev => prev === room.images.length - 1 ? 0 : prev + 1);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1.5 rounded-full opacity-0 group-hover/image:opacity-100 transition-opacity z-10"
                >
                  <ChevronRight size={16} className="text-black" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
                  {room.images.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400 font-medium">No Image Available</span>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

        {/* Status Badge */}
        {(showStatus || userRole === 'owner' || userRole === 'admin') && (
          <div className="absolute top-4 left-4">
            <Badge className={`${statusConfig.bg} ${statusConfig.color.replace('bg-', 'text-')} border border-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black tracking-wider uppercase flex items-center space-x-1.5`}>
              <statusConfig.icon className="h-3 w-3" />
              <span>{statusConfig.text}</span>
            </Badge>
          </div>
        )}

        {/* Views Count */}
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-xl text-[10px] font-bold flex items-center space-x-1.5">
            <Eye className="h-3 w-3" />
            <span>{room.views || 0}</span>
          </Badge>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-6 left-6 text-white">
          <div className="flex items-baseline space-x-1">
            <span className="text-3xl font-black">₹{room.price.toLocaleString()}</span>
            <span className="text-xs opacity-80 font-bold uppercase tracking-widest">/ month</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        {/* Title and Location */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-[10px] font-bold border-[#7172f9]/20 text-[#7172f9] rounded-lg px-2 py-0.5 uppercase tracking-tighter">
              {room.roomType}
            </Badge>
            <div className="flex items-center text-gray-400 text-xs font-medium">
              <MapPin className="h-3 w-3 mr-1 text-[#7172f9]" />
              {room.location.city}
            </div>
          </div>

          <h3 className="font-black text-xl text-gray-900 line-clamp-1 group-hover:text-[#7172f9] transition-colors duration-300">
            {room.title}
          </h3>

          <p className="text-sm text-gray-500 font-medium line-clamp-1">
            {room.location.area}, {room.location.address}
          </p>

          {room.status === 'rejected' && room.rejectionReason && (
            <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-100 animate-in slide-in-from-top-2 duration-500">
              <div className="flex items-start space-x-2">
                <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-red-600 uppercase tracking-wider">Rejection Reason</p>
                  <p className="text-xs text-red-700 font-medium leading-relaxed">
                    {room.rejectionReason}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Features Row */}
        <div className="flex items-center space-x-4 py-1">
          <div className="flex items-center space-x-1.5 text-gray-600">
            <div className="p-1.5 rounded-lg bg-gray-50">
              <Wifi className="h-3.5 w-3.5 text-[#7172f9]" />
            </div>
            <span className="text-[11px] font-bold">{room.features.wifi ? 'WiFi' : 'No WiFi'}</span>
          </div>
          <div className="flex items-center space-x-1.5 text-gray-600">
            <div className="p-1.5 rounded-lg bg-gray-50">
              <Car className="h-3.5 w-3.5 text-[#7172f9]" />
            </div>
            <span className="text-[11px] font-bold">{room.features.parking ? 'Parking' : 'No Parking'}</span>
          </div>
          {room.features.furnished && (
            <div className="flex items-center space-x-1.5 text-gray-600">
              <div className="p-1.5 rounded-lg bg-gray-50">
                <Home className="h-3.5 w-3.5 text-[#7172f9]" />
              </div>
              <span className="text-[11px] font-bold">Furnished</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2">
          {userRole === 'searcher' && (
            <Button
              onClick={() => onView?.(room)}
              className="w-full h-12 bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white border border-[#7172f9]/20 rounded-2xl font-black transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              View Details
            </Button>
          )}

          {userRole === 'owner' && (
            <div className="flex space-x-3">
              <Button
                onClick={() => onView?.(room)}
                variant="outline"
                className="flex-1 h-12 rounded-2xl font-bold border-gray-100 hover:bg-gray-50 hover:text-[#7172f9] transition-all"
              >
                View
              </Button>
              <Button
                onClick={() => onEdit?.(room)}
                className="flex-1 h-12 bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white border border-[#7172f9]/20 rounded-2xl font-bold transition-all duration-300 hover:scale-[1.02]"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          )}

          {userRole === 'admin' && (
            <div className="flex flex-col space-y-3">
              <Button onClick={() => onView?.(room)} variant="outline" className="w-full h-12 rounded-2xl font-bold border-gray-100">
                View Details
              </Button>

              <div className="flex space-x-2">
                {room.status !== 'approved' && (
                  <Button
                    onClick={() => onApprove?.(room.id)}
                    className="flex-1 h-10 bg-emerald-500 hover:bg-emerald-600 text-white border border-emerald-500/20 rounded-xl text-xs font-bold"
                  >
                    Approve
                  </Button>
                )}
                {room.status !== 'rejected' && (
                  <Button
                    onClick={() => onReject?.(room.id)}
                    className="flex-1 h-10 bg-red-500 hover:bg-red-600 text-white border border-red-500/20 rounded-xl text-xs font-bold"
                  >
                    Reject
                  </Button>
                )}
                {room.status !== 'pending' && (
                  <Button
                    onClick={() => onSetPending?.(room.id)}
                    variant="outline"
                    className="flex-1 h-10 rounded-xl text-xs font-bold border-gray-200 text-gray-600"
                  >
                    Set Pending
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ModernRoomCard;





