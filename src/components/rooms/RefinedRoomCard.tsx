import React, { useState } from 'react';
import { MapPin, Star, Heart } from 'lucide-react';
import { Room } from '../../types/room';
import { cn } from '@/lib/utils';

interface RefinedRoomCardProps {
    room: Room;
    onView?: (room: Room) => void;
}

const RefinedRoomCard: React.FC<RefinedRoomCardProps> = ({ room, onView }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <div
            className="group cursor-pointer"
            onClick={() => onView?.(room)}
        >
            {/* Image Container */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-3">
                <img
                    src={room.images?.[0]?.url || 'https://via.placeholder.com/400x400?text=No+Image'}
                    alt={room.title}
                    className={cn(
                        "w-full h-full object-cover transition-all duration-500",
                        imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95",
                        "group-hover:scale-105"
                    )}
                    onLoad={() => setImageLoaded(true)}
                />

                {/* Wishlist Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsLiked(!isLiked);
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all hover:scale-110 active:scale-95"
                >
                    <Heart
                        className={cn(
                            "w-4 h-4 transition-all",
                            isLiked ? "fill-red-500 stroke-red-500" : "stroke-gray-700"
                        )}
                    />
                </button>

                {/* Room Type Badge */}
                <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-semibold">
                        {room.roomType}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="space-y-1.5">
                {/* Location & Rating */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-600 text-sm font-medium">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        <span className="truncate">{room.location.city}</span>
                    </div>
                    {(room.rating || room.reviewsCount) && (
                        <div className="flex items-center text-sm">
                            <Star className="w-3.5 h-3.5 fill-black stroke-black mr-1" />
                            <span className="font-semibold">{room.rating || 'New'}</span>
                            {room.reviewsCount > 0 && (
                                <span className="text-gray-500 ml-1">({room.reviewsCount})</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Title */}
                <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-[#7172f9] transition-colors">
                    {room.title}
                </h3>

                {/* Features */}
                <p className="text-sm text-gray-500 line-clamp-1">
                    {[
                        room.features.wifi && 'WiFi',
                        room.features.parking && 'Parking',
                        room.features.furnished && 'Furnished'
                    ].filter(Boolean).join(' · ') || 'Basic amenities'}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1 pt-1">
                    <span className="text-lg font-bold text-gray-900">₹{room.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 font-medium">/ night</span>
                </div>
            </div>
        </div>
    );
};

export default RefinedRoomCard;
