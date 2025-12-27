import React, { useState } from 'react';
import { MapPin, Heart, Star, ArrowUpRight, Wifi, Car, Home } from 'lucide-react';
import { Room } from '../../types/room';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

interface UniqueRoomCardProps {
    room: Room;
    onView?: (room: Room) => void;
}

const UniqueRoomCard: React.FC<UniqueRoomCardProps> = ({ room, onView }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="group relative w-full aspect-[3/4] rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-[#7172f9]/20"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => onView?.(room)}
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={room.images?.[0]?.url || 'https://via.placeholder.com/800x1000?text=No+Image'}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80 opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            </div>

            {/* Floating Price Tag */}
            <div className="absolute top-4 right-4 z-10">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-2 text-white font-bold text-sm shadow-lg flex items-center gap-1 transition-transform duration-300 group-hover:scale-110">
                    <span>₹{room.price.toLocaleString()}</span>
                    <span className="text-[10px] font-normal opacity-80">/night</span>
                </div>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4 z-10">
                <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    {room.roomType}
                </div>
            </div>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500 ease-out translate-y-2 group-hover:translate-y-0">
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-white font-bold text-sm">{room.rating || 'New'}</span>
                    <span className="text-white/60 text-xs">({room.reviewsCount || 0} reviews)</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-1 leading-tight line-clamp-2">
                    {room.title}
                </h3>

                {/* Location */}
                <div className="flex items-center text-white/80 text-sm mb-4">
                    <MapPin className="w-3.5 h-3.5 mr-1.5" />
                    {room.location.city}, {room.location.country || 'Nepal'}
                </div>

                {/* Expanded Details (Visible on Hover) */}
                <div className={cn(
                    "grid grid-cols-3 gap-2 mb-4 transition-all duration-500 ease-out overflow-hidden",
                    isHovered ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
                )}>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 flex flex-col items-center justify-center text-white">
                        <Wifi className="w-4 h-4 mb-1 opacity-80" />
                        <span className="text-[10px]">{room.features.wifi ? 'WiFi' : 'No WiFi'}</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 flex flex-col items-center justify-center text-white">
                        <Car className="w-4 h-4 mb-1 opacity-80" />
                        <span className="text-[10px]">{room.features.parking ? 'Parking' : 'No Park'}</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 flex flex-col items-center justify-center text-white">
                        <Home className="w-4 h-4 mb-1 opacity-80" />
                        <span className="text-[10px]">{room.features.furnished ? 'Furnished' : 'Basic'}</span>
                    </div>
                </div>

                {/* Action Button */}
                <Button
                    className={cn(
                        "w-full rounded-xl bg-white text-black font-bold hover:bg-gray-100 transition-all duration-500",
                        isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    )}
                >
                    View Details
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                </Button>
            </div>

            {/* Like Button */}
            <button className="absolute bottom-6 right-6 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-red-500 transition-all duration-300 group-hover:-translate-y-14">
                <Heart className="w-5 h-5" />
            </button>
        </div>
    );
};

export default UniqueRoomCard;
