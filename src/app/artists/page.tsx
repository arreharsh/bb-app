'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArtistCard } from '@/components/ArtistCard';
import { FilterDrawer } from '@/components/FilterDrawer';
import { SkeletonList } from '@/components/SkeletonCard';
import { useLocation, useFilters } from '@/lib/context';
import { mockArtists, categories } from '@/lib/mockData';
import { filterArtistsByDistance } from '@/lib/haversine';
import { cn } from '@/lib/utils';

// One-shot load guard
let artistsLoaded = false;

function ArtistsContent() {
  const { userLocation } = useLocation();
  const { filters } = useFilters();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [search, setSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(!artistsLoaded);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    if (!artistsLoaded) {
      const t = setTimeout(() => { setIsLoading(false); artistsLoaded = true; }, 600);
      return () => clearTimeout(t);
    }
  }, []);

  const processedArtists = useMemo(() => {
    let result = filterArtistsByDistance(mockArtists, userLocation.latitude, userLocation.longitude);

    if (selectedCategory) result = result.filter((a) => a.categories.includes(selectedCategory as any));
    if (filters.categories.length > 0) result = result.filter((a) => a.categories.some((c) => filters.categories.includes(c)));
    if (filters.minRating > 0) result = result.filter((a) => a.rating >= filters.minRating);
    result = result.filter((a) => {
      const nums = a.priceRange.replace(/[₹,]/g, '').match(/\d+/g);
      const minPrice = nums ? parseInt(nums[0]) : 0;
      return minPrice <= filters.priceMax;
    });
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((a) =>
        a.name.toLowerCase().includes(q) ||
        a.categories.some((c) => c.toLowerCase().includes(q)) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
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
      {/* ── Sticky header ── */}
      <div className="bg-white sticky top-0 lg:top-[65px] z-30 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 pb-3">
          {/* Title row */}
          <div className="flex items-center gap-3 mb-3">
            {/* Back button only on mobile */}
            <Link href="/" className="lg:hidden">
              <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
            </Link>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-primary-500 hidden lg:block" />
              <h1 className="text-lg font-extrabold text-gray-900">Beauty Artists</h1>
            </div>
            <div className="ml-auto flex items-center gap-2">
              {!isLoading && (
                <span className="text-xs text-gray-400 font-medium hidden lg:block">{processedArtists.length} artists found</span>
              )}
              <button
                id="open-filters-btn"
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

          {/* Search */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              id="artists-search"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
              placeholder="Search artists, styles, categories..."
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
              selectedCategory === '' ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-600 border-gray-200')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-cat-${cat.id}`}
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

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-8">
        {!isLoading && (
          <p className="text-xs text-gray-400 mb-3 font-medium lg:hidden">{processedArtists.length} artists near you</p>
        )}

        {isLoading ? (
          <div className="lg:grid lg:grid-cols-3 lg:gap-4 space-y-3 lg:space-y-0">
            <SkeletonList count={6} variant="artist" />
          </div>
        ) : processedArtists.length === 0 ? (
          <div className="text-center py-16">
            <Search size={48} className="text-primary-200 mx-auto mb-4" />
            <p className="text-base font-bold text-gray-700">No artists found</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters or location</p>
          </div>
        ) : (
          <>
            {/* Mobile: list */}
            <div className="space-y-3 space-x-5 lg:hidden">
              {processedArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} variant="vertical" />
              ))}
            </div>
            {/* Desktop: 3-col grid */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-4">
              {processedArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} variant="vertical" />
              ))}
            </div>
          </>
        )}
      </div>

      <FilterDrawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  );
}

export default function ArtistsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-400">Loading...</div>}>
      <ArtistsContent />
    </Suspense>
  );
}
