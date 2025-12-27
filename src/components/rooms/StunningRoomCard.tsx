import React, { useState } from 'react';
import { MapPin, Star, Heart, ArrowRight, Sparkles, Zap } from 'lucide-react';
import { Room } from '../../types/room';
import { cn } from '@/lib/utils';

interface StunningRoomCardProps {
    room: Room;
    onView?: (room: Room) => void;
    featured?: boolean;
}

const StunningRoomCard: React.FC<StunningRoomCardProps> = ({ room, onView, featured = false }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    return (
        <div
            className={cn(
                "group relative overflow-hidden rounded-[2rem] cursor-pointer transition-all duration-500",
                featured ? "row-span-2" : "",
                isHovered ? "scale-[1.02]" : "scale-100"
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => onView?.(room)}
        >
            {/* Background Image with Overlay */}
            <div className={cn("relative overflow-hidden", featured ? "h-full min-h-[600px]" : "h-[400px]")}>
                <img
                    src={room.images?.[0]?.url || 'https://via.placeholder.com/800x600'}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                    style={{
                        transform: isHovered ? 'scale(1.1) rotate(1deg)' : 'scale(1)',
                    }}
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#7172f9]/20 to-transparent mix-blend-multiply" />

                {/* Trending Badge */}
                {featured && (
                    <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-lg animate-pulse">
                        <Zap className="w-4 h-4 text-white fill-white" />
                        <span className="text-white font-black text-sm">TRENDING</span>
                    </div>
                )}

                {/* Wishlist Heart */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsLiked(!isLiked);
                    }}
                    className={cn(
                        "absolute top-6 right-6 p-3 rounded-full backdrop-blur-xl transition-all duration-300",
                        isLiked ? "bg-red-500/90" : "bg-white/20 hover:bg-white/30"
                    )}
                >
                    <Heart className={cn("w-5 h-5", isLiked ? "fill-white stroke-white" : "stroke-white")} />
                </button>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8">
                    {/* Location */}
                    <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
                            <MapPin className="w-4 h-4 text-white" />
                            <span className="text-white font-semibold">{room.location.city}</span>
                        </div>
                        {room.rating && (
                            <div className="flex items-center gap-1.5 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <span className="text-white font-bold">{room.rating}</span>
                            </div>
                        )}
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-black text-white mb-3 leading-tight line-clamp-2">
                        {room.title}
                    </h3>

                    {/* Price & CTA */}
                    <div className="flex items-end justify-between">
                        <div>
                            <div className="text-white/60 text-sm font-medium mb-1">Starting from</div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-black text-white">₹{room.price.toLocaleString()}</span>
                                <span className="text-white/80 text-lg font-semibold">/night</span>
                            </div>
                        </div>

                        <div
                            className={cn(
                                "flex items-center gap-2 px-6 py-3 bg-white rounded-full transition-all duration-300",
                                isHovered ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                            )}
                        >
                            <span className="font-bold text-gray-900">View</span>
                            <ArrowRight className="w-5 h-5 text-gray-900" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StunningRoomCard;
