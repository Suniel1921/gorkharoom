// frontend/src/components/modals/RoomDetailsModal.tsx
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Room } from '../../types/room';
import { MapPin, Bed, DollarSign, Wifi, Car, User, Calendar, Clock, AlertCircle, PawPrint, } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';

interface RoomDetailsModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
}

const RoomDetailsModal: React.FC<RoomDetailsModalProps> = ({ room, isOpen, onClose }) => {
  if (!room) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] bg-gradient-to-br from-white to-gray-50 p-0 rounded-xl overflow-hidden shadow-2xl">
        <ScrollArea className="max-h-[80vh]">
          <DialogHeader className="p-6 bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] text-white">
            <DialogTitle className="text-3xl font-bold">{room.title}</DialogTitle>
          </DialogHeader>
          <div className="p-6 space-y-6">
            {/* Image Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {room.images && room.images.length > 0 ? (
                room.images.map((image, index) => (
                  <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-md">
                    <img
                      src={image.url}
                      alt={`${room.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x300?text=No+Image')}
                    />
                  </div>
                ))
              ) : (
                <div className="w-full aspect-[4/3] bg-gray-100 flex items-center justify-center rounded-lg shadow-md">
                  <span className="text-gray-500 font-medium">No Images Available</span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Key Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-700">
                  <MapPin className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Location</p>
                    <p className="text-gray-600">
                      {room.location.area}, {room.location.city}, {room.location.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Bed className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Room Type</p>
                    <p className="text-gray-600">
                      {room.roomType.charAt(0).toUpperCase() + room.roomType.slice(1)} Room
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <DollarSign className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Price</p>
                    <p className="text-gray-600">₹{room.price.toLocaleString()} / month</p>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-700">
                  <Calendar className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Available From</p>
                    <p className="text-gray-600">
                      {new Date(room.availability.availableFrom).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Clock className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Minimum Stay</p>
                    <p className="text-gray-600">{room.availability.minStay} months</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <p className="font-semibold text-lg text-gray-800">Description</p>
              <p className="text-gray-600 leading-relaxed">{room.description}</p>
            </div>

            {/* Features */}
            <div className="space-y-2">
              <p className="font-semibold text-lg text-gray-800">Features</p>
              <div className="flex flex-wrap gap-2">
                {room.features.furnished && (
                  <Badge className="bg-[#7172f9]/10 text-[#7172f9] hover:bg-[#7172f9]/20">Furnished</Badge>
                )}
                {room.features.wifi && (
                  <Badge className="bg-[#7172f9]/10 text-[#7172f9] hover:bg-[#7172f9]/20">
                    <Wifi className="h-4 w-4 inline mr-1" /> WiFi
                  </Badge>
                )}
                {room.features.parking && (
                  <Badge className="bg-[#7172f9]/10 text-[#7172f9] hover:bg-[#7172f9]/20">
                    <Car className="h-4 w-4 inline mr-1" /> Parking
                  </Badge>
                )}
                {room.features.kitchen && (
                  <Badge className="bg-[#7172f9]/10 text-[#7172f9] hover:bg-[#7172f9]/20">Kitchen</Badge>
                )}
                <Badge className="bg-[#7172f9]/10 text-[#7172f9] hover:bg-[#7172f9]/20">
                  {room.features.washroom.charAt(0).toUpperCase() + room.features.washroom.slice(1)} Washroom
                </Badge>
              </div>
            </div>

            {/* Preferences */}
            <div className="space-y-2">
              <p className="font-semibold text-lg text-gray-800">Preferences</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 text-gray-700">
                  <User className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Gender</p>
                    <p className="text-gray-600">
                      {room.preferences.gender.charAt(0).toUpperCase() + room.preferences.gender.slice(1)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <AlertCircle className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Smoking</p>
                    <p className="text-gray-600">{room.preferences.smokingAllowed ? 'Allowed' : 'Not Allowed'}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <PawPrint className="h-6 w-6 text-[#7172f9]" />
                  <div>
                    <p className="font-semibold text-sm">Pets</p>
                    <p className="text-gray-600">{room.preferences.petsAllowed ? 'Allowed' : 'Not Allowed'}</p>
                  </div>
                </div>
                {room.preferences.profession.length > 0 && (
                  <div className="flex items-center space-x-3 text-gray-700">
                    <User className="h-6 w-6 text-[#7172f9]" />
                    <div>
                      <p className="font-semibold text-sm">Preferred Professions</p>
                      <p className="text-gray-600">{room.preferences.profession.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Amenities */}
            {room.amenities.length > 0 && (
              <div className="space-y-2">
                <p className="font-semibold text-lg text-gray-800">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((amenity, index) => (
                    <Badge key={index} className="bg-[#7172f9]/10 text-[#7172f9] hover:bg-[#7172f9]/20">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Owner Contact */}
            <div className="space-y-2">
              <p className="font-semibold text-lg text-gray-800">Owner Contact</p>
              <div className="flex items-center space-x-3 text-gray-700">
                <User className="h-6 w-6 text-[#7172f9]" />
                <p className="text-gray-600">Phone: {room.ownerPhone}</p>
              </div>
            </div>
          </div>
          <DialogFooter className="p-6 bg-gray-50">
            <Button
              onClick={onClose}
              variant="outline"
              className="border-[#7172f9]/20 text-[#7172f9] hover:bg-[#7172f9]/5"
            >
              Close
            </Button>
          </DialogFooter>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default RoomDetailsModal;