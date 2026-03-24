'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, CheckCircle2, Clock, Zap, BadgeCheck } from 'lucide-react';
import { Artist } from '@/lib/types';
import { formatDistance } from '@/lib/haversine';
import { cn } from '@/lib/utils';

interface ArtistCardProps {
  artist: Artist & { distance?: number };
  variant?: 'horizontal' | 'vertical';
}

export function ArtistCard({ artist, variant = 'vertical' }: ArtistCardProps) {
  const dist = (artist as any).distance ?? 0;

  if (variant === 'horizontal') {
    return (
      <Link href={`/artist/${artist.id}`} id={`artist-card-${artist.id}`}>
        <div className="w-44 shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
          <div className="relative h-36">
            <Image
              src={artist.coverImage}
              alt={artist.name}
              className="w-full h-full object-cover"
              width={176}
              height={144}
            />
            {artist.isFeatured && (
              <div className="absolute top-2 left-2 bg-primary-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                <Zap size={8} /> Featured
              </div>
            )}
            <Image
              src={artist.avatar}
              alt={artist.name}
              className="absolute bottom-2 right-2 w-9 h-9 rounded-full border-2 border-white object-cover"
              width={36}
              height={36}
            />
          </div>
          <div className="px-3 pt-3 pb-3">
            <div className="flex items-center gap-1 mb-0.5">
              <p className="text-xs font-bold text-gray-900 truncate">{artist.name}</p>
              {artist.isVerified && (
                <BadgeCheck size={16} className="text-white fill-green-500 shrink-0" />
              )}
            </div>
            <p className="text-[10px] text-gray-400 mb-2">{artist.categories.join(', ')}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5">
                <Star size={10} className="text-amber-400 fill-amber-400" />
                <span className="text-[10px] font-semibold text-gray-700">{artist.rating}</span>
              </div>
              <div className="flex items-center gap-0.5 text-[10px] text-gray-400">
                <MapPin size={10} className="text-primary-400" />
                {formatDistance(dist)}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // vertical / list variant
  return (
    <Link href={`/artist/${artist.id}`} id={`artist-list-${artist.id}`}>
      <div className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
        <div className="relative shrink-0">
          <Image
            src={artist.avatar}
            alt={artist.name}
            className="w-20 h-20 rounded-xl object-cover"
            width={80}
            height={80}
          />
          {artist.isFeatured && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
              <Zap size={10} className="text-white" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-0.5">
            <p className="text-sm font-bold text-gray-900 truncate">{artist.name}</p>
            {artist.isVerified && (
                <BadgeCheck size={18} className="text-white fill-green-500 shrink-0" />
            )}
          </div>
          <p className="text-xs text-gray-400 mb-1.5">{artist.categories.join(' · ')}</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              <Star size={11} className="text-amber-400 fill-amber-400" />
              <span className="text-xs font-semibold text-gray-700">{artist.rating}</span>
              <span className="text-xs text-gray-400">({artist.totalReviews})</span>
            </div>
            <div className="flex items-center gap-0.5 text-xs text-gray-400">
              <MapPin size={11} className="text-primary-400" />
              {formatDistance(dist)}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs font-semibold text-primary-600">{artist.priceRange}</span>
            <div className="flex items-center gap-0.5 text-[10px] text-gray-400">
              <Clock size={10} />
              {artist.travel_radius_km} km radius
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
