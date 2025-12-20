import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  User,
  Wifi,
  Car,
  Share,
  Heart,
  Phone,
  MessageCircle,
  Calendar,
  Home,
  Shield,
  Star,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Eye,
  Tv,
  Wind,
  Zap,
  Navigation,
  Utensils,
  Dumbbell,
  Waves,
  ShieldCheck,
  Layout,
  Droplets,
  Monitor,
  Archive,
  CheckCircle2,
  UtensilsCrossed
} from 'lucide-react';
import { Room } from '../../types/room';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface RoomDetailPageProps {
  room: Room;
  onBack: () => void;
}

const RoomDetailPage: React.FC<RoomDetailPageProps> = ({ room, onBack }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getRoomTypeLabel = (type: string) => {
    const typeLabels: Record<string, string> = {
      single: 'Single Room',
      double: 'Double Room',
      shared: 'Shared Room',
      studio: 'Studio Apartment',
      apartment: 'Full Apartment'
    };
    return typeLabels[type.toLowerCase()] || type;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getAmenityIcon = (amenity: string) => {
    const lowerAmenity = amenity.toLowerCase();
    if (lowerAmenity.includes('wifi')) return <Wifi className="h-5 w-5" />;
    if (lowerAmenity.includes('parking')) return <Car className="h-5 w-5" />;
    if (lowerAmenity.includes('kitchen')) return <Utensils className="h-5 w-5" />;
    if (lowerAmenity.includes('laundry') || lowerAmenity.includes('washing')) return <Wind className="h-5 w-5" />;
    if (lowerAmenity.includes('ac') || lowerAmenity.includes('air')) return <Wind className="h-5 w-5" />;
    if (lowerAmenity.includes('tv')) return <Tv className="h-5 w-5" />;
    if (lowerAmenity.includes('gym')) return <Dumbbell className="h-5 w-5" />;
    if (lowerAmenity.includes('pool')) return <Waves className="h-5 w-5" />;
    if (lowerAmenity.includes('security')) return <ShieldCheck className="h-5 w-5" />;
    if (lowerAmenity.includes('balcony') || lowerAmenity.includes('terrace') || lowerAmenity.includes('garden')) return <Layout className="h-5 w-5" />;
    if (lowerAmenity.includes('water')) return <Droplets className="h-5 w-5" />;
    if (lowerAmenity.includes('power') || lowerAmenity.includes('backup')) return <Zap className="h-5 w-5" />;
    if (lowerAmenity.includes('table') || lowerAmenity.includes('desk')) return <Monitor className="h-5 w-5" />;
    if (lowerAmenity.includes('wardrobe') || lowerAmenity.includes('cupboard')) return <Archive className="h-5 w-5" />;
    return <CheckCircle2 className="h-5 w-5" />;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to listings</span>
            </Button>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Share className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[60vh]">
          {/* Main Image */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-xl">
            <img
              src={room.images[currentImageIndex]?.url}
              alt={room.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-lg backdrop-blur-sm">
              {currentImageIndex + 1} / {room.images.length}
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 gap-4">
            {room.images.slice(1, 5).map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                onClick={() => setCurrentImageIndex(index + 1)}
              >
                <img
                  src={image.url}
                  alt={`Room ${index + 2}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {index === 3 && room.images.length > 5 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-semibold">
                    +{room.images.length - 5} more
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-3xl font-bold text-foreground mb-2">{room.title}</h1>
                      <div className="flex items-center text-muted-foreground mb-4">
                        <MapPin className="h-5 w-5 mr-2 text-[#7172f9]" />
                        <span>{room.location.address}, {room.location.area}, {room.location.city}</span>
                      </div>
                    </div>
                    <Badge className={getStatusColor(room.status)}>
                      {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                    </Badge>
                  </div>

                  <div className="flex items-center space-x-4 flex-wrap gap-2">
                    <Badge variant="secondary" className="text-sm">
                      {getRoomTypeLabel(room.roomType)}
                    </Badge>
                    <div className="flex items-center text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < Math.floor(room.rating || 0) ? 'fill-current' : ''}`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-muted-foreground">
                        {room.rating || 0} ({room.reviewsCount || 0} reviews)
                      </span>
                    </div>
                    <Badge variant="outline" className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {room.views || 0} views
                    </Badge>
                    <Badge variant={room.availability.available ? "default" : "secondary"} className="flex items-center">
                      {room.availability.available ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <XCircle className="h-3 w-3 mr-1" />
                      )}
                      {room.availability.available ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{room.description}</p>

                  {/* Location Highlights */}
                  {(room.location.landmarks?.length || room.location.googleMapsLink) && (
                    <div className="space-y-3 pt-2">
                      <h4 className="font-semibold text-foreground flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-[#7172f9]" />
                        Location Highlights
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {room.location.landmarks?.map((landmark, index) => (
                          <Badge key={index} variant="outline" className="bg-[#7172f9]/5 border-[#7172f9]/20 text-[#7172f9]">
                            {landmark}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Property Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Clock className="h-5 w-5 mx-auto mb-1 text-[#7172f9]" />
                      <p className="text-sm font-medium">Available From</p>
                      <p className="text-xs text-muted-foreground">{formatDate(room.availability.availableFrom)}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Calendar className="h-5 w-5 mx-auto mb-1 text-[#7172f9]" />
                      <p className="text-sm font-medium">Min Stay</p>
                      <p className="text-xs text-muted-foreground">{room.availability.minStay} months</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Users className="h-5 w-5 mx-auto mb-1 text-[#7172f9]" />
                      <p className="text-sm font-medium">Gender Pref.</p>
                      <p className="text-xs text-muted-foreground capitalize">{room.preferences.gender}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Shield className="h-5 w-5 mx-auto mb-1 text-[#7172f9]" />
                      <p className="text-sm font-medium">Washroom</p>
                      <p className="text-xs text-muted-foreground capitalize">{room.features.washroom}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features & Amenities */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Features & Amenities</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Room Features */}
                  <div>
                    <h4 className="font-medium mb-3 text-muted-foreground">Room Features</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div className="flex items-center">
                          <Home className="h-4 w-4 mr-2 text-[#7172f9]" />
                          <span className="text-sm">Furnished</span>
                        </div>
                        {room.features.furnished ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div className="flex items-center">
                          <Car className="h-4 w-4 mr-2 text-[#7172f9]" />
                          <span className="text-sm">Parking</span>
                        </div>
                        {room.features.parking ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div className="flex items-center">
                          <Wifi className="h-4 w-4 mr-2 text-[#7172f9]" />
                          <span className="text-sm">WiFi</span>
                        </div>
                        {room.features.wifi ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div className="flex items-center">
                          <UtensilsCrossed className="h-4 w-4 mr-2 text-[#7172f9]" />
                          <span className="text-sm">Kitchen Access</span>
                        </div>
                        {room.features.kitchen ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Additional Amenities */}
                  <div>
                    <h4 className="font-medium mb-3 text-muted-foreground">Additional Amenities</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {room.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center p-2 bg-muted/30 rounded">
                          <div className="text-[#7172f9] mr-2">
                            {getAmenityIcon(amenity)}
                          </div>
                          <span className="text-sm">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tenant Preferences & Rules */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Tenant Preferences & House Rules</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-medium text-muted-foreground">Preferences</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <span className="text-sm">Preferred Profession</span>
                        <Badge variant="outline">{room.preferences.profession.join(', ')}</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <span className="text-sm">Gender Preference</span>
                        <Badge variant="outline" className="capitalize">{room.preferences.gender}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-muted-foreground">House Rules</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <span className="text-sm">Smoking</span>
                        {room.preferences.smokingAllowed ? (
                          <Badge variant="default" className="bg-green-100 text-green-800">Allowed</Badge>
                        ) : (
                          <Badge variant="destructive">Not Allowed</Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <span className="text-sm">Pets</span>
                        {room.preferences.petsAllowed ? (
                          <Badge variant="default" className="bg-green-100 text-green-800">Allowed</Badge>
                        ) : (
                          <Badge variant="destructive">Not Allowed</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price & Booking */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <p className="text-3xl font-bold text-foreground">₹{room.price.toLocaleString()}</p>
                  <p className="text-muted-foreground">per month</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Available from:</span>
                    <span className="font-medium">{formatDate(room.availability.availableFrom)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Minimum stay:</span>
                    <span className="font-medium">{room.availability.minStay} months</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant={room.availability.available ? "default" : "secondary"}>
                      {room.availability.available ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>
                </div>

                <Separator className="my-4" />

                {/* Google Maps CTA */}
                {room.location.googleMapsLink && (
                  <div className="mb-6">
                    <div
                      className="relative h-32 w-full rounded-lg overflow-hidden cursor-pointer group mb-2"
                      onClick={() => window.open(room.location.googleMapsLink, '_blank')}
                    >
                      <img
                        src={`https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400&auto=format&fit=crop`}
                        alt="Map Preview"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <div className="bg-white/90 p-2 rounded-full shadow-lg">
                          <Navigation className="h-5 w-5 text-[#7172f9]" />
                        </div>
                      </div>
                    </div>
                    <Button
                      className="w-full bg-[#7172f9] hover:bg-[#7172f9]/90 text-white"
                      onClick={() => window.open(room.location.googleMapsLink, '_blank')}
                    >
                      <MapPin className="mr-2 h-4 w-4" />
                      View on Google Maps
                    </Button>
                  </div>
                )}

                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white border-0">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact Owner
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Visit
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Owner Info */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Owner Information</h3>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-12 w-12 bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] rounded-full flex items-center justify-center text-white font-bold">
                    {(room.ownerName || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium">{room.ownerName}</p>
                    <p className="text-sm text-muted-foreground">Property Owner</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-sm">{room.ownerPhone}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-sm">Member since {new Date(room.createdAt).getFullYear()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoomDetailPage;
