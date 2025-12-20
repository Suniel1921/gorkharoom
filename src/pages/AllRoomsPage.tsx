import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Filter } from 'lucide-react';
import ModernHeader from '../components/layout/ModernHeader';
import ModernRoomCard from '../components/rooms/ModernRoomCard';
import SearchFilters from '../components/search/SearchFilters';
import { Room, SearchFilters as SearchFiltersType } from '../types/room';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

import { useRoomStore } from '../store/roomStore';

const AllRoomsPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFiltersType>({});
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { rooms, fetchAllRooms, isLoading, error } = useRoomStore();

  React.useEffect(() => {
    fetchAllRooms();
  }, [fetchAllRooms]);

  const handleViewRoom = (room: Room) => {
    const slug = (room as any).slug || room.id;
    navigate(`/room-detailed/${slug}`);
  };

  const handleBackToDashboard = () => {
    if (isAuthenticated) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const filterRooms = (rooms: Room[], filters: SearchFiltersType): Room[] => {
    return rooms.filter(room => {
      // Price filter
      if (filters.minPrice && room.price < filters.minPrice) return false;
      if (filters.maxPrice && room.price > filters.maxPrice) return false;

      // Location filter - only filter if location is defined and not the default value
      if (filters.location &&
        !room.location.area.toLowerCase().includes(filters.location.toLowerCase()) &&
        !room.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Room type filter
      if (filters.roomType && filters.roomType.length > 0 &&
        !filters.roomType.includes(room.roomType)) {
        return false;
      }

      // Amenities filter
      if (filters.amenities && filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity =>
          room.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      // Features filter
      if (filters.furnished && !room.features.furnished) return false;
      if (filters.parking && !room.features.parking) return false;
      if (filters.wifi && !room.features.wifi) return false;
      if (filters.kitchen && !room.features.kitchen) return false;

      // Washroom type filter - only filter if washroom is defined
      if (filters.washroom && room.features.washroom !== filters.washroom) return false;

      // Gender preference filter - only filter if gender is defined
      if (filters.gender && room.preferences.gender !== 'any' &&
        room.preferences.gender !== filters.gender) return false;

      // Availability filter
      if (filters.availableFrom) {
        const roomAvailableDate = new Date(room.availability.availableFrom);
        const filterDate = new Date(filters.availableFrom);
        if (roomAvailableDate > filterDate) return false;
      }

      // Minimum stay filter
      if (filters.minStay && room.availability.minStay > filters.minStay) return false;

      return true;
    });
  };

  const filteredRooms = filterRooms(rooms, filters);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#7172f9] mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading all rooms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Something went wrong</h1>
          <p className="text-muted-foreground">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ModernHeader />

      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            {/* Only show back button if user is authenticated and came from another page */}
            {isAuthenticated && window.history.length > 1 && (
              <Button
                variant="ghost"
                onClick={handleBackToDashboard}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <div>
              <h1 className="text-2xl font-bold text-foreground">All Rooms</h1>
              <p className="text-muted-foreground">
                {filteredRooms.length} {filteredRooms.length === 1 ? 'room' : 'rooms'} available
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex gap-6">
          {/* Sticky Filters Sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-80 flex-shrink-0`}>
            <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
              <SearchFilters
                filters={filters}
                onFiltersChange={setFilters}
                onClose={() => setShowFilters(false)}
                isModal={showFilters && window.innerWidth < 768}
              />
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="flex-1">
            {filteredRooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRooms.map(room => (
                  <ModernRoomCard
                    key={room.id}
                    room={room}
                    onView={handleViewRoom}
                    userRole={user?.role || 'searcher'}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No rooms found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters to see more results.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setFilters({})}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllRoomsPage;