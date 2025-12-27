import React, { useState } from 'react';
import { MapPin, Star, Heart, Shield, CheckCircle } from 'lucide-react';
import { Room } from '../../types/room';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface PremiumRoomCardProps {
    room: Room;
    onView?: (room: Room) => void;
}

const PremiumRoomCard: React.FC<PremiumRoomCardProps> = ({ room, onView }) => {
    const [isLiked, setIsLiked] = useState(false);

    return (
        <div
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-[#7172f9]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#7172f9]/10 cursor-pointer group"
            onClick={() => onView?.(room)}
        >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
                <img
                    src={room.images?.[0]?.url || 'https://via.placeholder.com/600x400'}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Wishlist */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsLiked(!isLiked);
                    }}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-white/95 hover:bg-white shadow-lg transition-all hover:scale-110"
                >
                    <Heart className={cn("w-5 h-5", isLiked ? "fill-red-500 stroke-red-500" : "stroke-gray-700")} />
                </button>

                {/* Verified Badge */}
                {room.status === 'approved' && (
                    <div className="absolute top-4 left-4">
                        <Badge className="bg-emerald-500 text-white border-0 px-3 py-1.5 flex items-center gap-1.5 font-semibold">
                            <Shield className="w-3.5 h-3.5" />
                            Verified
                        </Badge>
                    </div>
                )}

                {/* Price Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg">
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-gray-900">₹{room.price.toLocaleString()}</span>
                            <span className="text-sm text-gray-600">/night</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Location & Rating */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center text-gray-600">
                        <MapPin className="w-4 h-4 mr-1.5 flex-shrink-0 text-[#7172f9]" />
                        <span className="font-semibold text-gray-900">{room.location.city}</span>
                        <span className="mx-1.5">·</span>
                        <span className="text-sm">{room.location.area}</span>
                    </div>

                    {room.rating && (
                        <div className="flex items-center bg-gray-900 text-white px-3 py-1.5 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-white mr-1" />
                            <span className="font-bold text-sm">{room.rating}</span>
                        </div>
                    )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 leading-tight">
                    {room.title}
                </h3>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="border-gray-200 text-gray-700 font-medium">
                        {room.roomType}
                    </Badge>
                    {room.features.wifi && (
                        <Badge variant="outline" className="border-gray-200 text-gray-700 font-medium">
                            <CheckCircle className="w-3 h-3 mr-1 text-emerald-500" />
                            WiFi
                        </Badge>
                    )}
                    {room.features.parking && (
                        <Badge variant="outline" className="border-gray-200 text-gray-700 font-medium">
                            <CheckCircle className="w-3 h-3 mr-1 text-emerald-500" />
                            Parking
                        </Badge>
                    )}
                </div>

                {/* CTA */}
                <button className="w-full py-3 px-4 bg-gray-900 hover:bg-[#7172f9] text-white rounded-2xl font-semibold transition-colors duration-300">
                    View Details
                </button>
            </div>
        </div>
    );
};

export default PremiumRoomCard;
