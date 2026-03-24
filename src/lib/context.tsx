'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { UserLocation, FilterState } from '@/lib/types';
import { defaultUserLocation } from '@/lib/mockData';

interface LocationContextType {
  userLocation: UserLocation;
  setUserLocation: (location: UserLocation) => void;
  isDetecting: boolean;
  detectLocation: () => void;
}

interface FilterContextType {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  resetFilters: () => void;
}

const LocationContext = createContext<LocationContextType | null>(null);
const FilterContext = createContext<FilterContextType | null>(null);

const defaultFilters: FilterState = {
  distanceRange: 20,
  priceMin: 0,
  priceMax: 10000,
  minRating: 0,
  categories: [],
  sortBy: 'nearest',
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userLocation, setUserLocationState] = useState<UserLocation>(defaultUserLocation);
  const [isDetecting, setIsDetecting] = useState(false);
  const [filters, setFiltersState] = useState<FilterState>(defaultFilters);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocationState({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          address: 'Your Location',
          city: 'Current City',
        });
        setIsDetecting(false);
      },
      () => {
        setIsDetecting(false);
      },
      { timeout: 8000 }
    );
  }, []);

  const setUserLocation = useCallback((location: UserLocation) => {
    setUserLocationState(location);
  }, []);

  const setFilters = useCallback((f: FilterState) => {
    setFiltersState(f);
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters);
  }, []);

  return (
    <LocationContext.Provider value={{ userLocation, setUserLocation, isDetecting, detectLocation }}>
      <FilterContext.Provider value={{ filters, setFilters, resetFilters }}>
        {children}
      </FilterContext.Provider>
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used inside AppProvider');
  return ctx;
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used inside AppProvider');
  return ctx;
}
