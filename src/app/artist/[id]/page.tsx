'use client';

import { useState, useMemo, use } from 'react';
import { ArrowLeft, Star, MapPin, BadgeCheck, Clock, Heart, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { mockArtists } from '@/lib/mockData';
import { useLocation } from '@/lib/context';
import { haversineDistance, formatDistance } from '@/lib/haversine';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Service } from '@/lib/types';

export default function ArtistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { userLocation } = useLocation();
  const [isLiked, setIsLiked] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState<'services' | 'reviews' | 'about'>('services');

  const artist = useMemo(() => mockArtists.find((a) => a.id === id), [id]);
  const distance = useMemo(() => {
    if (!artist) return 0;
    return haversineDistance(userLocation.latitude, userLocation.longitude, artist.latitude, artist.longitude);
  }, [artist, userLocation]);

  if (!artist) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-gray-600 font-semibold">Artist not found</p>
        <Link href="/artists" className="mt-4 text-primary-500 font-medium">← Back to Artists</Link>
      </div>
    );
  }

  const handleBook = () => {
    const service = selectedService || artist.services[0];
    router.push(`/booking?type=artist&id=${artist.id}&service=${service.id}`);
  };

  const stats = [
    { label: 'Rating', value: artist.rating.toString() },
    { label: 'Reviews', value: artist.totalReviews.toString() },
    { label: 'Experience', value: artist.experience },
    { label: 'Distance', value: formatDistance(distance).split(' ')[0] },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto lg:px-8 lg:py-6">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">

          {/* ── Left / Main Column ── */}
          <div className="lg:col-span-2">
            {/* Cover Image */}
            <div className="relative h-72 lg:h-80 lg:rounded-2xl overflow-hidden">
              <Image
                src={artist.coverImage}
                alt={artist.name}
                className="w-full h-full object-cover"
                width={256}
                height={160}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Back & Actions */}
              <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-5">
                <button
                  onClick={() => router.back()}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center shadow-sm"
                >
                  <ArrowLeft size={16} className="text-gray-800" />
                </button>
                <div className="flex gap-2">
                  <button id="share-artist-btn" className="w-9 h-9 rounded-full glass flex items-center justify-center shadow-sm">
                    <Share2 size={15} className="text-gray-800" />
                  </button>
                  <button
                    id="like-artist-btn"
                    onClick={() => setIsLiked(!isLiked)}
                    className="w-9 h-9 rounded-full glass flex items-center justify-center shadow-sm"
                  >
                    <Heart size={15} className={cn('transition-all', isLiked ? 'text-primary-500 fill-primary-500' : 'text-gray-800')} />
                  </button>
                </div>
              </div>

              {/* Artist info overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end gap-3">
                <Image
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-16 h-16 rounded-2xl border-2 border-white object-cover shadow-md"
                  width={64}
                  height={64}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-xl font-extrabold text-white">{artist.name}</h1>
                    {artist.isVerified && <BadgeCheck size={18} className="text-white fill-green-500" />}
                  </div>
                  <p className="text-white/80 text-xs">{artist.categories.join(' · ')}</p>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="bg-white mx-4 lg:mx-0 -mt-3 lg:mt-4 rounded-2xl card-shadow grid grid-cols-4 relative z-10">
              {stats.map((stat, i) => (
                <div key={stat.label} className={cn('py-3 text-center', i < 3 && 'border-r border-gray-100')}>
                  <p className="text-base font-extrabold text-gray-900">{stat.value}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Meta info */}
            <div className="mx-4 lg:mx-0 mt-3 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-primary-500" />
                <span className="text-xs text-gray-500">{formatDistance(distance)}</span>
              </div>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-500">Travels up to {artist.travel_radius_km} km</span>
            </div>

            {/* Tags */}
            <div className="flex gap-2 px-4 lg:px-0 mt-3 overflow-x-auto scrollbar-hide">
              {artist.tags.map((tag) => (
                <span key={tag} className="shrink-0 text-xs bg-primary-50 text-primary-600 font-semibold px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex bg-white mx-4 lg:mx-0 mt-4 rounded-2xl p-1 card-shadow">
              {(['services', 'reviews', 'about'] as const).map((tab) => (
                <button
                  key={tab}
                  id={`tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'flex-1 py-2 rounded-xl text-xs font-semibold transition-all capitalize',
                    activeTab === tab ? 'bg-primary-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="px-4 lg:px-0 mt-4 pb-32 lg:pb-8">
              {activeTab === 'services' && (
                <div className="space-y-3">
                  {artist.services.map((service) => (
                    <button
                      key={service.id}
                      id={`service-${service.id}`}
                      onClick={() => setSelectedService(selectedService?.id === service.id ? null : service)}
                      className={cn(
                        'w-full text-left bg-white rounded-2xl p-4 card-shadow transition-all border-2',
                        selectedService?.id === service.id ? 'border-primary-500 bg-primary-50/50' : 'border-transparent hover:border-primary-200'
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-sm font-bold text-gray-900">{service.name}</h3>
                            <span className="text-[10px] bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full font-semibold">{service.category}</span>
                          </div>
                          <p className="text-xs text-gray-500 mb-2">{service.description}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <Clock size={11} /><span>{service.duration} min</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <p className="text-base font-extrabold text-primary-600">₹{service.price.toLocaleString()}</p>
                          <div className={cn('w-5 h-5 rounded-full border-2 mt-2 ml-auto transition-all',
                            selectedService?.id === service.id ? 'border-primary-500 bg-primary-500' : 'border-gray-300')}>
                            {selectedService?.id === service.id && (
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  <div className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-4xl font-extrabold text-gray-900">{artist.rating}</p>
                      <div className="flex items-center gap-0.5 justify-center mt-1">
                        {[1,2,3,4,5].map((s) => (
                          <Star key={s} size={12} className={cn(s <= Math.round(artist.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200')} />
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{artist.totalReviews} reviews</p>
                    </div>
                    <div className="flex-1 space-y-1">
                      {[5,4,3,2,1].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-400 w-3">{s}</span>
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${s === 5 ? 70 : s === 4 ? 20 : s === 3 ? 8 : 2}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {artist.reviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-2xl p-4 card-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center text-white text-xs font-bold">
                            {review.author[0]}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{review.author}</p>
                            <p className="text-[10px] text-gray-400">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[1,2,3,4,5].map((s) => (
                            <Star key={s} size={10} className={cn(s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200')} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'about' && (
                <div className="space-y-3">
                  <div className="bg-white rounded-2xl p-4 card-shadow">
                    <h3 className="text-sm font-bold text-gray-900 mb-2">About {artist.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{artist.bio}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 card-shadow">
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center"><MapPin size={14} className="text-primary-500" /></div>
                        <div>
                          <p className="text-xs text-gray-400">Service Area</p>
                          <p className="text-sm font-semibold text-gray-800">Travels up to {artist.travel_radius_km} km</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center"><Clock size={14} className="text-primary-500" /></div>
                        <div>
                          <p className="text-xs text-gray-400">Experience</p>
                          <p className="text-sm font-semibold text-gray-800">{artist.experience}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Desktop Booking Sidebar ── */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-[90px]">
              <div className="bg-white rounded-2xl card-shadow p-5 border border-gray-100">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <Image
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-12 h-12 rounded-xl object-cover"
                    width={48}
                    height={48}
                  />
                  <div>
                    <p className="font-bold text-gray-900">{artist.name}</p>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-semibold text-gray-700">{artist.rating}</span>
                      <span className="text-xs text-gray-400">({artist.totalReviews})</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-bold text-gray-700 mb-3">Select Service</p>
                <div className="space-y-2 mb-4">
                  {artist.services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(selectedService?.id === service.id ? null : service)}
                      className={cn(
                        'w-full text-left p-3 rounded-xl border-2 transition-all',
                        selectedService?.id === service.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-primary-200'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{service.name}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{service.duration} min</p>
                        </div>
                        <p className="text-sm font-extrabold text-primary-600">₹{service.price.toLocaleString()}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Starting from</span>
                    <span className="text-xl font-extrabold text-primary-600">
                      ₹{(selectedService || artist.services[0])?.price.toLocaleString()}
                    </span>
                  </div>
                  {selectedService && (
                    <p className="text-xs text-gray-400 mt-1">
                      Selected: <span className="text-primary-600 font-semibold">{selectedService.name}</span>
                    </p>
                  )}
                </div>

                <button
                  id="book-artist-btn"
                  onClick={handleBook}
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  Book Now
                </button>

                <div className="mt-3 p-3 bg-primary-50 rounded-xl">
                  <p className="text-xs text-primary-700 text-center">Free cancellation up to 24 hours before your appointment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky book button */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-4 z-40 lg:hidden">
        <div className="bg-primary-50 backdrop-blur-md rounded-xl p-3 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-xs text-gray-400">Starting from</p>
              <p className="text-lg font-extrabold text-primary-600">
                ₹{selectedService ? selectedService.price.toLocaleString() : artist.services[0]?.price.toLocaleString()}
              </p>
            </div>
            <button
              onClick={handleBook}
              className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
       
            >
              Book Now 
            </button> 
          </div>
          
          {selectedService && (
            <>
            <div className='w-full border-t-2 border-dashed rounded-full my-2' />
            <p className="text-xs text-gray-500 text-center">Selected: <span className="text-primary-600 font-semibold">{selectedService.name}</span></p></>
          )}
        </div>
      </div>
    </div>
  );
}
