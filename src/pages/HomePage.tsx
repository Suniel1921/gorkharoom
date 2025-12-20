
import React from 'react';
import ModernHeader from '../components/layout/ModernHeader';
import HeroSection from '../components/layout/HeroSection';
import FeaturedRooms from '../components/rooms/FeaturedRooms';
import { useQuery } from '@tanstack/react-query';
import { Room } from '../types/room';
import { useNavigate } from 'react-router-dom';

import { useRoomStore } from '../store/roomStore';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { featuredRooms, fetchFeaturedRooms, isLoading, error } = useRoomStore();

  React.useEffect(() => {
    fetchFeaturedRooms();
  }, [fetchFeaturedRooms]);

  const handleViewRoom = (room: Room) => {
    // Backend uses slug for single room retrieval
    const slug = (room as any).slug || room.id;
    navigate(`/room-detailed/${slug}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#7172f9] mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading amazing rooms...</p>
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
      <HeroSection />
      <FeaturedRooms
        rooms={featuredRooms}
        onViewRoom={handleViewRoom}
        userRole="searcher"
      />
    </div>
  );
};

export default HomePage;
