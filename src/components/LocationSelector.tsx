'use client';

import { useState } from 'react';
import { MapPin, Navigation, Search, X, ChevronDown } from 'lucide-react';
import { useLocation } from '@/lib/context';
import { cn } from '@/lib/utils';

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

export function LocationSelector() {
  const { userLocation, setUserLocation, isDetecting, detectLocation } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = popularLocations.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (loc: (typeof popularLocations)[0]) => {
    setUserLocation({ latitude: loc.lat, longitude: loc.lng, address: loc.name, city: loc.city });
    setIsOpen(false);
    setSearch('');
  };

  return (
    <div className="relative">
      <button
        id="location-selector-btn"
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 group"
      >
        <MapPin size={14} className="text-primary-500 shrink-0" />
        <span className="text-sm font-semibold text-gray-700 max-w-[180px] truncate">
          {userLocation.address}
        </span>
        <ChevronDown size={13} className="text-gray-400 group-hover:text-gray-600 transition-transform" />
      </button>

      {/* Bottom Sheet Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative bg-white rounded-t-3xl shadow-2xl z-10 max-h-[80vh] flex flex-col">
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-gray-200 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">Choose Location</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={15} className="text-gray-500" />
              </button>
            </div>

            {/* GPS */}
            <div className="px-5 py-3 border-b border-gray-100">
              <button
                id="use-gps-btn"
                onClick={() => { detectLocation(); setIsOpen(false); }}
                disabled={isDetecting}
                className="flex items-center gap-3 w-full py-3 px-4 rounded-2xl bg-primary-50 border border-primary-100 hover:bg-primary-100 transition-colors disabled:opacity-60"
              >
                <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center">
                  <Navigation size={16} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-900">
                    {isDetecting ? 'Detecting location...' : 'Use my current location'}
                  </p>
                  <p className="text-xs text-gray-500">Precise results via GPS</p>
                </div>
              </button>
            </div>

            {/* Search */}
            <div className="px-5 pt-3 pb-2">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
                <Search size={15} className="text-gray-400 shrink-0" />
                <input
                  id="location-search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search area..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
                  autoFocus
                />
                {search && (
                  <button onClick={() => setSearch('')}>
                    <X size={13} className="text-gray-400" />
                  </button>
                )}
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto flex-1 px-5 pb-6">
              <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">Popular Areas</p>
              <div className="space-y-1">
                {filtered.map((loc) => {
                  const isActive = userLocation.address === loc.name;
                  return (
                    <button
                      key={loc.name}
                      id={`loc-${loc.name.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => handleSelect(loc)}
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors text-left',
                        isActive ? 'bg-primary-50' : 'hover:bg-gray-50'
                      )}
                    >
                      <div className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                        isActive ? 'bg-primary-100' : 'bg-gray-100'
                      )}>
                        <MapPin size={14} className={isActive ? 'text-primary-500' : 'text-gray-400'} />
                      </div>
                      <div>
                        <p className={cn('text-sm font-semibold', isActive ? 'text-primary-600' : 'text-gray-800')}>
                          {loc.name}
                        </p>
                        <p className="text-xs text-gray-400">{loc.city}</p>
                      </div>
                      {isActive && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-primary-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
