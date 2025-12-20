
import React from 'react';
import { Search, MapPin, Star, Grid } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useNavigate } from 'react-router-dom';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  const heroImages = [
    'https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&h=800&fit=crop'
  ];

  const handleBrowseAllRooms = () => {
    navigate('/all-rooms');
  };

  return (
    <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === 0 ? 'opacity-100' : 'opacity-0'
                }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                animation: `slideshow 20s infinite ${index * 4}s`
              }}
            />
          ))}
        </div>

        {/* Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl">
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7172f9] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7172f9]"></span>
          </span>
          <span className="text-sm font-medium">100+ New rooms added this week</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1] tracking-tight animate-slide-up">
          Find Your Perfect
          <span className="block bg-gradient-to-r from-[#7172f9] via-[#9b9cfd] to-[#7172f9] bg-[length:200%_auto] animate-gradient bg-clip-text text-transparent">
            Room in Nepal
          </span>
        </h1>

        <p className="text-lg md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto leading-relaxed animate-slide-up delay-100">
          Discover handpicked, verified rooms across Kathmandu, Lalitpur, and beyond.
          Experience the comfort of home with our premium listings.
        </p>

        {/* Search Bar with Glassmorphism */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-3 mb-10 max-w-3xl mx-auto shadow-2xl animate-slide-up delay-200">
          <div className="flex flex-col md:flex-row gap-2">
            <div className="flex-[2] relative">
              <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7172f9]" />
              <Input
                placeholder="Where do you want to live?"
                className="pl-12 h-14 bg-white/10 border-0 text-white placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg rounded-2xl"
              />
            </div>
            <div className="flex-1 h-14 bg-white/10 rounded-2xl flex items-center px-4 border-l border-white/10 hidden md:flex">
              <Grid className="h-5 w-5 text-[#9b9cfd] mr-2" />
              <span className="text-gray-300">Any Room Type</span>
            </div>
            <Button className="h-14 px-10 bg-gradient-to-r from-[#7172f9] to-[#9b9cfd] hover:opacity-90 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7172f9]/20">
              <Search className="w-5 h-5 mr-2" />
              Search
            </Button>
          </div>
        </div>

        {/* Action Buttons & Stats */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up delay-300">
          <Button
            onClick={handleBrowseAllRooms}
            variant="outline"
            className="bg-white/5 backdrop-blur-md border-white/20 text-white hover:bg-white/10 h-14 px-10 rounded-2xl text-lg font-semibold transition-all"
          >
            <Grid className="w-5 h-5 mr-2 text-[#7172f9]" />
            Explore All
          </Button>

          <div className="flex items-center space-x-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-white/20" alt="User" />
              ))}
              <div className="w-10 h-10 rounded-full bg-[#7172f9] border-2 border-white/20 flex items-center justify-center text-xs font-bold text-white">+1k</div>
            </div>
            <div className="text-left">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-sm font-medium text-gray-300">Trusted by 10,000+ users</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideshow {
          0%, 15% { opacity: 1; }
          20%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
