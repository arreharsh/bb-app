'use client';

import Link from 'next/link';
import { Search, MapPin, ChevronDown, Sparkles, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from '@/lib/context';
import { useAuth } from '@/lib/authContext';
import { LocationSelector } from './LocationSelector';
import { useEffect } from 'react';

export function DesktopHeader() {
  const { userLocation } = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [locationOpen, setLocationOpen] = useState(false);


  const [displayText, setDisplayText] = useState("");
  
    const texts = [
      "Search artists, salons, services...",
      "Find makeup artists near you...",
      "Book hair stylists today...",
      "Discover nail artists...",
    ];
  
    useEffect(() => {
      let textIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
  
      const typingSpeed = 80;
      const deletingSpeed = 40;
      const pauseTime = 1200;
  
      const type = () => {
        const currentText = texts[textIndex];
  
        if (!isDeleting) {
          setDisplayText(currentText.slice(0, charIndex + 1));
          charIndex++;
  
          if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(type, pauseTime);
            return;
          }
        } else {
          setDisplayText(currentText.slice(0, charIndex - 1));
          charIndex--;
  
          if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
          }
        }
  
        setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
      };
  
      type();
    }, []);

  return (
    <header className="hidden lg:flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 shrink-0">
        <div className="w-9 h-9 rounded-xl gradient-pink flex items-center justify-center shadow-md">
          <Sparkles size={18} className="text-white" />
        </div>
        <div className="leading-none">
          <span className="text-lg font-extrabold text-gray-900">Baddie</span>
          <span className="text-lg font-extrabold text-primary-500">Blush</span>
        </div>
      </Link>

      {/* Location Button */}
      <div className="relative">
        <button
          id="desktop-location-btn"
          onClick={() => setLocationOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-primary-50 hover:border-primary-200 transition-colors group"
        >
          <MapPin size={15} className="text-primary-500 shrink-0" />
          <span className="text-sm font-semibold text-gray-700 max-w-[180px] truncate">
            {userLocation.address}
          </span>
          <ChevronDown size={13} className="text-gray-400 group-hover:text-primary-400 transition-colors" />
        </button>

        {/* Inline LocationSelector sheet trigger */}
        {locationOpen && (
          <LocationSelectorOverlay onClose={() => setLocationOpen(false)} />
        )}
      </div>

      {/* Search Bar */}
      <Link href="/artists" className="flex-1 max-w-md mx-6" id="desktop-search-bar">
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 hover:border-primary-300 hover:bg-primary-50/50 transition-colors group">
          <Search size={16} className="text-primary-400 shrink-0" /> <div className="h-5 bg-gray-200 w-0.5 rounded-full" />
          <span className="text-sm text-gray-400 group-hover:text-gray-500 transition-colors">
            {displayText}
          </span>
        </div>
      </Link>

      {/* Right: Get App + Auth */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          id="get-app-btn"
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-colors"
        >
          <Smartphone size={15} />
          Get App
        </button>

        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <Link href="/profile">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="w-7 h-7 rounded-full gradient-pink flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-700">{user?.name?.split(' ')[0]}</span>
              </div>
            </Link>
            <button
              id="desktop-logout-btn"
              onClick={logout}
              className="text-xs text-gray-400 hover:text-red-400 font-medium px-2 py-1 transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/auth">
              <button id="desktop-signup-btn" className="text-sm font-bold px-4 py-2 bg-primary-500 text-white rounded-xl hover:opacity-90 transition-opacity shadow-sm">
                Get Started
              </button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

// Inline overlay for desktop location sheet
function LocationSelectorOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10" onClick={(e) => e.stopPropagation()}>
        {/* We reuse the existing LocationSelector which renders its own sheet */}
        <DesktopLocationPicker onClose={onClose} />
      </div>
    </div>
  );
}

function DesktopLocationPicker({ onClose }: { onClose: () => void }) {
  // This just triggers LocationSelector to open
  // We'll use a different approach by rendering LocationSelector in open state directly
  const { userLocation, setUserLocation, isDetecting, detectLocation } = useLocation();
  const [search, setSearch] = useState('');

  const popularLocations = [
    { name: 'Bandra West',    city: 'Mumbai', lat: 19.076,   lng: 72.8777 },
    { name: 'Juhu',           city: 'Mumbai', lat: 19.1075,  lng: 72.8264 },
    { name: 'Andheri West',   city: 'Mumbai', lat: 19.1197,  lng: 72.8464 },
    { name: 'Powai',          city: 'Mumbai', lat: 19.1165,  lng: 72.906  },
    { name: 'Dadar',          city: 'Mumbai', lat: 19.018,   lng: 72.8497 },
    { name: 'Colaba',         city: 'Mumbai', lat: 18.9067,  lng: 72.8147 },
    { name: 'Santacruz West', city: 'Mumbai', lat: 19.083,   lng: 72.8306 },
    { name: 'Malad West',     city: 'Mumbai', lat: 19.187,   lng: 72.8477 },
  ];

  const filtered = popularLocations.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (loc: typeof popularLocations[0]) => {
    setUserLocation({ latitude: loc.lat, longitude: loc.lng, address: loc.name, city: loc.city });
    onClose();
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl w-72 border border-gray-100 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">Choose Location</p>
        <button onClick={onClose} className="text-xs text-gray-400 hover:text-gray-600">✕</button>
      </div>
      <div className="px-3 py-2 border-b border-gray-100">
        <button
          onClick={() => { detectLocation(); onClose(); }}
          disabled={isDetecting}
          className="w-full flex items-center gap-2 px-3 py-2 bg-primary-50 rounded-xl text-sm font-semibold text-primary-600 hover:bg-primary-100 transition-colors disabled:opacity-60"
        >
          <MapPin size={14} />
          {isDetecting ? 'Detecting...' : 'Use Current Location'}
        </button>
      </div>
      <div className="px-3 py-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search area..."
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
          autoFocus
        />
      </div>
      <div className="max-h-52 overflow-y-auto px-2 pb-2">
        {filtered.map((loc) => (
          <button
            key={loc.name}
            onClick={() => handleSelect(loc)}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-colors ${
              userLocation.address === loc.name ? 'bg-primary-50 text-primary-600 font-semibold' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <MapPin size={12} className={userLocation.address === loc.name ? 'text-primary-500' : 'text-gray-300'} />
            <div>
              <p className="font-medium leading-none">{loc.name}</p>
              <p className="text-xs text-gray-400">{loc.city}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
