'use client';

import { useState } from 'react';
import { X, SlidersHorizontal, Star, MapPin, Tag } from 'lucide-react';
import { useFilters } from '@/lib/context';
import { categories } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { Category } from '@/lib/types';

const DISTANCE_OPTIONS = [
  { label: 'Up to 5 km',  value: 5  },
  { label: 'Up to 10 km', value: 10 },
  { label: 'Up to 20 km', value: 20 },
  { label: 'Any distance', value: 100 },
];
const RATING_OPTIONS = [
  { label: '3.0+', value: 3   },
  { label: '4.0+', value: 4   },
  { label: '4.5+', value: 4.5 },
];
const SORT_OPTIONS = [
  { label: 'Nearest',          value: 'nearest'   },
  { label: 'Top Rated',        value: 'top_rated' },
  { label: 'Price: Low to High', value: 'price_low' },
  { label: 'Price: High to Low', value: 'price_high' },
] as const;

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FilterDrawer({ isOpen, onClose }: FilterDrawerProps) {
  const { filters, setFilters, resetFilters } = useFilters();
  const [local, setLocal] = useState({ ...filters });

  const toggle = (cat: Category) =>
    setLocal((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));

  const apply = () => { setFilters(local); onClose(); };
  const reset = () => { resetFilters(); setLocal({ distanceRange: 20, priceMin: 0, priceMax: 10000, minRating: 0, categories: [], sortBy: 'nearest' }); };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-t-3xl shadow-2xl z-10 max-h-[90vh] flex flex-col">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-primary-500" />
            <h3 className="text-base font-bold text-gray-900">Filters</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
            <X size={15} className="text-gray-500" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-6">
          {/* Sort */}
          <div>
            <p className="text-sm font-bold text-gray-800 mb-3">Sort By</p>
            <div className="grid grid-cols-2 gap-2">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  id={`sort-${opt.value}`}
                  onClick={() => setLocal((p) => ({ ...p, sortBy: opt.value as any }))}
                  className={cn(
                    'py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center',
                    local.sortBy === opt.value
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-gray-600 border-gray-200'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Distance */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={14} className="text-primary-500" />
              <p className="text-sm font-bold text-gray-800">Distance</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {DISTANCE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  id={`dist-${opt.value}`}
                  onClick={() => setLocal((p) => ({ ...p, distanceRange: opt.value }))}
                  className={cn(
                    'py-2 px-3 rounded-xl text-xs font-semibold border transition-all',
                    local.distanceRange === opt.value
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-gray-600 border-gray-200'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Star size={14} className="text-primary-500" />
              <p className="text-sm font-bold text-gray-800">Minimum Rating</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setLocal((p) => ({ ...p, minRating: 0 }))}
                className={cn(
                  'py-2 px-3 rounded-xl text-xs font-semibold border transition-all',
                  local.minRating === 0
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'bg-white text-gray-600 border-gray-200'
                )}
              >
                Any
              </button>
              {RATING_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  id={`rating-${opt.value}`}
                  onClick={() => setLocal((p) => ({ ...p, minRating: opt.value }))}
                  className={cn(
                    'flex items-center gap-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all',
                    local.minRating === opt.value
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-gray-600 border-gray-200'
                  )}
                >
                  <Star size={10} className={local.minRating === opt.value ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Tag size={14} className="text-primary-500" />
              <p className="text-sm font-bold text-gray-800">Categories</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isSelected = local.categories.includes(cat.label as Category);
                return (
                  <button
                    key={cat.id}
                    id={`filter-cat-tag-${cat.id}`}
                    onClick={() => toggle(cat.label as Category)}
                    className={cn(
                      'py-2 px-4 rounded-xl text-xs font-semibold border transition-all',
                      isSelected
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-white text-gray-600 border-gray-200'
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <p className="text-sm font-bold text-gray-800 mb-1">Max Price</p>
            <p className="text-xs text-gray-400 mb-3">Up to ₹{local.priceMax.toLocaleString()}</p>
            <input
              id="price-range-slider"
              type="range"
              min={500}
              max={10000}
              step={500}
              value={local.priceMax}
              onChange={(e) => setLocal((p) => ({ ...p, priceMax: Number(e.target.value) }))}
              className="w-full accent-primary-500"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>₹500</span>
              <span>₹10,000</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-gray-100 flex gap-3 pb-safe">
          <button
            id="filter-reset-btn"
            onClick={reset}
            className="flex-1 py-3 rounded-2xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Reset All
          </button>
          <button
            id="filter-apply-btn"
            onClick={apply}
            className="flex-1 py-3 rounded-2xl text-sm font-bold text-white shadow-md hover:shadow-lg transition-all"
            style={{ background: 'linear-gradient(135deg, #f472b6, #ec4899)' }}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
