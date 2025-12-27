import React from 'react';
import { Flame, Home, Castle, Mountain, Palmtree, Tent, Sparkles, Waves, Building, Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryBarProps {
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

const categories = [
    { id: 'all', label: 'All', icon: Home },
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'rooms', label: 'Rooms', icon: Building },
    { id: 'countryside', label: 'Countryside', icon: Mountain },
    { id: 'beachfront', label: 'Beachfront', icon: Palmtree },
    { id: 'mansions', label: 'Mansions', icon: Castle },
    { id: 'tiny-homes', label: 'Tiny homes', icon: Tent },
    { id: 'design', label: 'Design', icon: Sparkles },
    { id: 'amazing-pools', label: 'Amazing pools', icon: Waves },
    { id: 'bed-breakfast', label: 'Bed & Breakfast', icon: Coffee },
];

const CategoryBar: React.FC<CategoryBarProps> = ({ selectedCategory, onSelectCategory }) => {
    return (
        <div className="sticky top-[80px] z-20 bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center space-x-8 overflow-x-auto no-scrollbar py-4">
                    {categories.map((category) => {
                        const Icon = category.icon;
                        const isSelected = selectedCategory === category.id;

                        return (
                            <button
                                key={category.id}
                                onClick={() => onSelectCategory(category.id)}
                                className={cn(
                                    "flex flex-col items-center min-w-[64px] cursor-pointer group transition-all duration-200",
                                    isSelected ? "text-black" : "text-gray-500 hover:text-gray-800"
                                )}
                            >
                                <Icon
                                    size={24}
                                    className={cn(
                                        "mb-2 transition-transform duration-200 group-hover:scale-110",
                                        isSelected ? "stroke-[2.5px]" : "stroke-[1.5px]"
                                    )}
                                />
                                <span
                                    className={cn(
                                        "text-xs font-medium whitespace-nowrap relative pb-2",
                                        isSelected ? "font-bold" : ""
                                    )}
                                >
                                    {category.label}
                                    {isSelected && (
                                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded-full" />
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CategoryBar;
