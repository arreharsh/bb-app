'use client';

import Link from 'next/link';
import { Star, MapPin, Clock, Zap, Scissors, BadgeCheck } from 'lucide-react';
import { Salon } from '@/lib/types';
import Image from 'next/image';
import { formatDistance } from '@/lib/haversine';
import { cn } from '@/lib/utils';

interface SalonCardProps {
  salon: Salon & { distance?: number };
  variant?: 'featured' | 'list';
}

export function SalonCard({ salon, variant = 'list' }: SalonCardProps) {
  const dist = (salon as any).distance ?? 0;

  if (variant === 'featured') {
    return (
      <Link href={`/salon/${salon.id}`} id={`salon-feat-${salon.id}`}>
        <div className="w-64 shrink-0 bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-shadow cursor-pointer">
          <div className="relative h-36">
            <Image
              src={salon.image}
              alt={salon.name}
              className="w-full h-full object-cover"
              width={256}
              height={144}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {salon.isFeatured && (
              <div className="absolute top-2 left-2 bg-primary-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                <Zap size={8} /> Top Pick
              </div>
            )}
            <div className="absolute bottom-2 left-3 right-3">
              <p className="text-white text-sm font-bold leading-tight">{salon.name}</p>
            </div>
          </div>
          <div className="px-3 py-2.5">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-0.5">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-xs font-semibold text-gray-700">{salon.rating}</span>
              </div>
              <div className="flex items-center gap-0.5 text-xs text-gray-400">
                <MapPin size={11} className="text-primary-400" />
                {formatDistance(dist)}
              </div>
            </div>
            <p className="text-[10px] text-gray-400 truncate">{salon.address}</p>
          </div>
        </div>
      </Link>
    );
  }

  // list variant
  return (
    <Link href={`/salon/${salon.id}`} id={`salon-list-${salon.id}`}>
      <div className="bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-shadow cursor-pointer">
        <div className="relative h-40">
          <Image
            src={salon.coverImage}
            alt={salon.name}
            className="w-full h-full object-cover"
            width={256}
            height={160}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {salon.isFeatured && (
            <div className="absolute top-3 left-3 bg-primary-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
              <Zap size={8} /> Top Pick
            </div>
          )}
          {salon.isVerified && (
            <div className="absolute top-3 right-3 bg-white backdrop-blur-sm text-green-500 text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5">
              <BadgeCheck size={13} className="text-white fill-green-500" /> Verified
            </div>
          )}
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-white font-bold text-sm">{salon.name}</p>
            <p className="text-white/70 text-xs flex items-center gap-0.5 mt-0.5">
              <MapPin size={10} /> {salon.address}
            </p>
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                <span className="text-xs font-bold text-gray-800">{salon.rating}</span>
                <span className="text-xs text-gray-400">({salon.totalReviews})</span>
              </div>
              <div className="flex items-center gap-0.5 text-xs text-gray-400">
                <MapPin size={11} className="text-primary-400" />
                {formatDistance(dist)}
              </div>
            </div>
            <span className="text-xs font-semibold text-primary-600">{salon.priceRange}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <Clock size={11} />
              {salon.openingHours}
            </div>
            <div className="flex items-center gap-1">
              <Scissors size={11} />
              {salon.categories.slice(0, 2).join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
