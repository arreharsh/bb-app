'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { Search, SlidersHorizontal, X, MapPin, Scissors } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SalonCard } from '@/components/SalonCard';
import { FilterDrawer } from '@/components/FilterDrawer';
import { useLocation, useFilters } from '@/lib/context';
import { mockSalons, categories } from '@/lib/mockData';
import { sortSalonsByDistance } from '@/lib/haversine';
import { cn } from '@/lib/utils';

let salonsLoaded = false;

function SalonsContent() {
  const { userLocation } = useLocation();
  const { filters } = useFilters();
  const [search, setSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(!salonsLoaded);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    if (!salonsLoaded) {
      const t = setTimeout(() => { setIsLoading(false); salonsLoaded = true; }, 600);
      return () => clearTimeout(t);
    }
  }, []);

  const processedSalons = useMemo(() => {
    let result = sortSalonsByDistance(mockSalons, userLocation.latitude, userLocation.longitude);

    if (selectedCategory) result = result.filter((s) => s.categories.includes(selectedCategory as any));
    if (filters.categories.length > 0) result = result.filter((s) => s.categories.some((c) => filters.categories.includes(c)));
    result = result.filter((s) => s.distance <= filters.distanceRange);
    if (filters.minRating > 0) result = result.filter((s) => s.rating >= filters.minRating);
    result = result.filter((s) => {
      const nums = s.priceRange.replace(/[₹,]/g, '').match(/\d+/g);
      const minPrice = nums ? parseInt(nums[0]) : 0;
      return minPrice <= filters.priceMax;
    });
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((s) =>
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q) ||
        s.categories.some((c) => c.toLowerCase().includes(q)) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    switch (filters.sortBy) {
      case 'nearest': result.sort((a, b) => a.distance - b.distance); break;
      case 'top_rated': result.sort((a, b) => b.rating - a.rating); break;
      case 'price_low': result.sort((a, b) => parseInt(a.priceRange.replace(/[^0-9]/g, '').slice(0, 5)) - parseInt(b.priceRange.replace(/[^0-9]/g, '').slice(0, 5))); break;
      case 'price_high': result.sort((a, b) => parseInt(b.priceRange.replace(/[^0-9]/g, '').slice(0, 5)) - parseInt(a.priceRange.replace(/[^0-9]/g, '').slice(0, 5))); break;
    }
    return result;
  }, [userLocation, filters, search, selectedCategory]);

  const activeFilterCount = [
    filters.categories.length > 0,
    filters.minRating > 0,
    filters.distanceRange !== 20,
    filters.priceMin > 0 || filters.priceMax < 10000,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky header */}
      <div className="bg-white sticky top-0 lg:top-[65px] z-30 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 pb-3">
          <div className="flex items-center gap-3 mb-3">
            <Link href="/" className="lg:hidden">
              <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
            </Link>
            <div className="flex items-center gap-2">
              <Scissors size={18} className="text-primary-500 hidden lg:block" />
              <h1 className="text-lg font-extrabold text-gray-900">Salons</h1>
            </div>
            <div className="ml-auto flex items-center gap-2">
              {!isLoading && (
                <span className="text-xs text-gray-400 font-medium hidden lg:block">{processedSalons.length} salons near {userLocation.address}</span>
              )}
              <button
                id="salons-filter-btn"
                onClick={() => setIsFilterOpen(true)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all border',
                  activeFilterCount > 0 ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-600 border-gray-200'
                )}
              >
                <SlidersHorizontal size={14} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-0.5 bg-white/30 rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              id="salons-search"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
              placeholder="Search salons, areas, services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')}>
                <X size={14} className="text-gray-400" />
              </button>
            )}
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide px-4 lg:px-8 pb-3 max-w-7xl mx-auto">
          <button
            onClick={() => setSelectedCategory('')}
            className={cn('shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
              !selectedCategory ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-600 border-gray-200')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.label ? '' : cat.label)}
              className={cn('shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
                selectedCategory === cat.label ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-600 border-gray-200')}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-8">
        {!isLoading && (
          <div className="flex items-center gap-2 mb-3 lg:hidden">
            <MapPin size={12} className="text-primary-400" />
            <p className="text-xs text-gray-400 font-medium">{processedSalons.length} salons near {userLocation.address}</p>
          </div>
        )}

        {isLoading ? (
          <div className="lg:grid lg:grid-cols-2 xl:grid-cols-3 lg:gap-4 space-y-4 lg:space-y-0">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden card-shadow">
                <div className="h-40 shimmer" />
                <div className="px-4 py-3 space-y-2">
                  <div className="h-4 shimmer rounded-lg w-2/3" />
                  <div className="h-3 shimmer rounded-lg w-full" />
                  <div className="h-3 shimmer rounded-lg w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : processedSalons.length === 0 ? (
          <div className="text-center py-16">
            <Scissors size={48} className="text-primary-200 mx-auto mb-4" />
            <p className="text-base font-bold text-gray-700">No salons found</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters or location</p>
          </div>
        ) : (
          <>
            {/* Mobile: vertical list */}
            <div className="space-y-4 pb-4 lg:hidden">
              {processedSalons.map((salon) => (
                <SalonCard key={salon.id} salon={salon} variant="list" />
              ))}
            </div>
            {/* Desktop: 2-col grid (larger cards) */}
            <div className="hidden lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-4 pb-4">
              {processedSalons.map((salon) => (
                <SalonCard key={salon.id} salon={salon} variant="list" />
              ))}
            </div>
          </>
        )}
      </div>

      <FilterDrawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  );
}

export default function SalonsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-400">Loading...</div>}>
      <SalonsContent />
    </Suspense>
  );
}
