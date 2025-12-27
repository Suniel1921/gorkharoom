import React, { useEffect, useMemo } from 'react';
import ModernHeader from '../components/layout/ModernHeader';
import CategoryBar from '../components/layout/CategoryBar';
import ModernRoomCard from '../components/rooms/ModernRoomCard';
import { useRoomStore } from '../store/roomStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { Room } from '../types/room';
import { Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    rooms,
    fetchAllRooms,
    isLoading,
    error,
    selectedCategory,
    setSelectedCategory
  } = useRoomStore();
  const { user, updateProfile } = useAuthStore();

  const handleUpdateLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      await updateProfile({
        coordinates: { lat: latitude, lng: longitude }
      });
      fetchAllRooms(); // Refresh rooms with new location
    }, (error) => {
      console.error('Error getting location:', error);
    });
  };

  useEffect(() => {
    fetchAllRooms();
  }, [fetchAllRooms]);

  const filteredRooms = useMemo(() => {
    if (selectedCategory === 'all') return rooms;
    if (selectedCategory === 'trending') return [...rooms].sort((a, b) => (b.views || 0) - (a.views || 0));

    return rooms.filter(room => {
      const type = room.roomType.toLowerCase();
      switch (selectedCategory) {
        case 'rooms':
          return type.includes('single') || type.includes('double') || type.includes('shared');
        case 'mansions':
        case 'design':
          return type.includes('apartment') || type.includes('house');
        case 'tiny-homes':
          return type.includes('studio');
        case 'amazing-pools':
          return room.description.toLowerCase().includes('pool') || room.amenities?.some(a => a.toLowerCase().includes('pool'));
        default:
          return true;
      }
    });
  }, [rooms, selectedCategory]);

  const recommendedRooms = useMemo(() => {
    if (!user || (!user.coordinates && !user.city && !user.area)) return [];

    const userCity = user.city?.toLowerCase();
    const userArea = user.area?.toLowerCase();
    const userCoords = user.coordinates;

    // Helper to calculate distance in km
    const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
      const R = 6371; // Radius of the earth in km
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    return rooms.filter(room => {
      if (userCoords && room.location?.coordinates) {
        const dist = getDistance(
          userCoords.lat, userCoords.lng,
          room.location.coordinates.lat, room.location.coordinates.lng
        );
        return dist < 10; // Within 10km
      }
      const roomCity = room.location?.city?.toLowerCase();
      const roomArea = room.location?.area?.toLowerCase();
      return roomCity === userCity || roomArea === userArea;
    }).slice(0, 5);
  }, [rooms, user]);

  // Periodic location prompt
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (user && !user.coordinates) {
      interval = setInterval(() => {
        if (window.confirm("Better Experience? Allow location access to see rooms nearest to you first.")) {
          handleUpdateLocation();
        }
      }, 120000); // 2 minutes
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [user]);

  const handleViewRoom = (room: Room) => {
    const slug = (room as any).slug || room.id;
    navigate(`/room-detailed/${slug}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#7172f9] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium animate-pulse">Finding perfect stays...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center max-w-md px-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
          <p className="text-gray-500 mb-6">{error}</p>
          <Button onClick={() => fetchAllRooms()} className="bg-[#7172f9]">Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white">
        <ModernHeader />
        <CategoryBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {/* Main Content */}
      <main className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        {/* Location Prompt */}
        {user && !user.coordinates && (
          <div className="mb-8 p-6 bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] rounded-[2rem] text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg shadow-[#7172f9]/20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                <Map className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Better Experience?</h3>
                <p className="text-white/80 text-sm">Allow location access to see rooms nearest to you first.</p>
              </div>
            </div>
            <Button
              onClick={handleUpdateLocation}
              className="bg-white text-[#7172f9] hover:bg-gray-50 font-bold px-8 rounded-xl h-12"
            >
              Allow Location
            </Button>
          </div>
        )}

        {/* Recommended Section */}
        {recommendedRooms.length > 0 && selectedCategory === 'all' && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
                <p className="text-gray-500">
                  {user?.coordinates ? 'Rooms within 10km' : `Rooms in ${user?.area || user?.city}`}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
              {recommendedRooms.map((room) => (
                <ModernRoomCard
                  key={`rec-${room.id}`}
                  room={room}
                  onView={handleViewRoom}
                  userRole="searcher"
                />
              ))}
            </div>
            <div className="mt-8 border-b border-gray-100"></div>
          </div>
        )}

        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
            {filteredRooms.map((room) => (
              <ModernRoomCard
                key={room.id}
                room={room}
                onView={handleViewRoom}
                userRole="searcher"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Map className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No matches found</h3>
            <p className="text-gray-500 max-w-sm mx-auto mb-8">
              We couldn't find any rooms matching your selected category. Try exploring other categories!
            </p>
            <Button
              onClick={() => setSelectedCategory('all')}
              variant="outline"
              className="border-black text-black hover:bg-gray-50"
            >
              Show all rooms
            </Button>
          </div>
        )}
      </main>

      {/* Floating Map Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <button className="bg-[#222222] hover:scale-105 transition-transform text-white px-5 py-3.5 rounded-full font-semibold shadow-xl flex items-center space-x-2">
          <span>Show map</span>
          <Map size={18} />
        </button>
      </div>
    </div>
  );
};

export default HomePage;
