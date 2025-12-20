
import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import RoomDetailPage from '../components/rooms/RoomDetailPage';
import { Room } from '../types/room';
import { useNavigate } from 'react-router-dom';

import { useRoomStore } from '../store/roomStore';

const RoomDetailedPage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>(); // This is actually the slug
  const navigate = useNavigate();
  const { currentRoom, fetchRoomBySlug, isLoading, error } = useRoomStore();

  React.useEffect(() => {
    if (roomId) {
      fetchRoomBySlug(roomId);
    }
  }, [roomId, fetchRoomBySlug]);

  const handleBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading room details...</p>
        </div>
      </div>
    );
  }

  if (error || !currentRoom) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Room not found</h1>
          <p className="text-muted-foreground">The room you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return <RoomDetailPage room={currentRoom} onBack={handleBack} />;
};

export default RoomDetailedPage;
