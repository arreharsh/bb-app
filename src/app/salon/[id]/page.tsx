'use client';

import { useState, useMemo, use } from 'react';
import { ArrowLeft, Star, MapPin, CheckCircle2, Clock, Heart, Share2, BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { mockSalons } from '@/lib/mockData';
import { useLocation } from '@/lib/context';
import { haversineDistance, formatDistance } from '@/lib/haversine';
import { cn } from '@/lib/utils';
import { Service } from '@/lib/types';

export default function SalonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { userLocation } = useLocation();
  const [isLiked, setIsLiked] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState<'services' | 'reviews' | 'about'>('services');

  const salon = useMemo(() => mockSalons.find((s) => s.id === id), [id]);
  const distance = useMemo(() => {
    if (!salon) return 0;
    return haversineDistance(userLocation.latitude, userLocation.longitude, salon.latitude, salon.longitude);
  }, [salon, userLocation]);

  if (!salon) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-gray-600 font-semibold">Salon not found</p>
        <Link href="/salons" className="mt-4 text-primary-500 font-medium">← Back to Salons</Link>
      </div>
    );
  }

  const handleBook = () => {
    const service = selectedService || salon.services[0];
    router.push(`/booking?type=salon&id=${salon.id}&service=${service.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto lg:px-8 lg:py-6">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">

          {/* ── Left / Main Column ── */}
          <div className="lg:col-span-2">
            {/* Cover */}
            <div className="relative h-64 lg:h-80 lg:rounded-2xl overflow-hidden">
              <img src={salon.coverImage} alt={salon.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-5">
                <button onClick={() => router.back()} className="w-9 h-9 rounded-full glass flex items-center justify-center shadow-sm">
                  <ArrowLeft size={16} className="text-gray-800" />
                </button>
                <div className="flex gap-2">
                  <button id="share-salon-btn" className="w-9 h-9 rounded-full glass flex items-center justify-center shadow-sm">
                    <Share2 size={15} className="text-gray-800" />
                  </button>
                  <button
                    id="like-salon-btn"
                    onClick={() => setIsLiked(!isLiked)}
                    className="w-9 h-9 rounded-full glass flex items-center justify-center shadow-sm"
                  >
                    <Heart size={15} className={cn(isLiked ? 'text-primary-500 fill-primary-500' : 'text-gray-800')} />
                  </button>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-1.5 mb-1">
                  <h1 className="text-xl font-extrabold text-white">{salon.name}</h1>
                  {salon.isVerified && <BadgeCheck size={18} className="text-white fill-green-500" />}
                  {salon.isFeatured && (
                    <span className="bg-primary-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">TOP</span>
                  )}
                </div>
                <p className="text-white/70 text-xs flex items-center gap-1">
                  <MapPin size={11} /> {salon.address}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white mx-4 lg:mx-0 -mt-3 lg:mt-4 rounded-2xl card-shadow grid grid-cols-4 relative z-10">
              {[
                { label: 'Rating', value: salon.rating.toString() },
                { label: 'Reviews', value: salon.totalReviews.toString() },
                { label: 'Distance', value: formatDistance(distance).split(' ')[0] },
                { label: 'Price', value: salon.priceRange.split('–')[0].trim() },
              ].map((stat, i) => (
                <div key={stat.label} className={cn('py-3 text-center', i < 3 && 'border-r border-gray-100')}>
                  <p className="text-sm font-extrabold text-gray-900">{stat.value}</p>
                  <p className="text-[10px] text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Info row */}
            <div className="mx-4 lg:mx-0 mt-3 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                <Clock size={12} className="text-primary-500" />
                <span className="text-xs text-gray-500">{salon.openingHours}</span>
              </div>
              <div className="w-1 h-1 bg-gray-300 rounded-full" />
              <div className="flex items-center gap-1">
                <MapPin size={12} className="text-primary-500" />
                <span className="text-xs text-gray-500">{formatDistance(distance)}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-2 px-4 lg:px-0 mt-3 overflow-x-auto scrollbar-hide">
              {salon.tags.map((tag) => (
                <span key={tag} className="shrink-0 text-xs bg-primary-50 text-primary-600 font-semibold px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex bg-white mx-4 lg:mx-0 mt-4 rounded-2xl p-1 card-shadow">
              {(['services', 'reviews', 'about'] as const).map((tab) => (
                <button
                  key={tab}
                  id={`salon-tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'flex-1 py-2 rounded-xl text-xs font-semibold transition-all capitalize',
                    activeTab === tab ? 'bg-primary-500 text-white shadow-sm' : 'text-gray-500'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="px-4 lg:px-0 mt-4 pb-32 lg:pb-8">
              {activeTab === 'services' && (
                <div className="space-y-3">
                  {salon.services.map((service) => (
                    <button
                      key={service.id}
                      id={`salon-service-${service.id}`}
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
                          <div className={cn('w-5 h-5 rounded-full border-2 mt-2 ml-auto',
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
                      <p className="text-4xl font-extrabold text-gray-900">{salon.rating}</p>
                      <div className="flex gap-0.5 justify-center mt-1">
                        {[1,2,3,4,5].map((s) => (
                          <Star key={s} size={12} className={cn(s <= Math.round(salon.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200')} />
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{salon.totalReviews} reviews</p>
                    </div>
                    <div className="flex-1 space-y-1">
                      {[5,4,3,2,1].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-400 w-3">{s}</span>
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${s===5?65:s===4?25:s===3?8:2}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {salon.reviews.map((review) => (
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
                        <div className="flex gap-0.5">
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
                    <h3 className="text-sm font-bold text-gray-900 mb-2">About {salon.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{salon.description}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 card-shadow">
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Location & Hours</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0"><MapPin size={14} className="text-primary-500" /></div>
                        <div>
                          <p className="text-xs text-gray-400">Address</p>
                          <p className="text-sm font-semibold text-gray-800">{salon.address}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0"><Clock size={14} className="text-primary-500" /></div>
                        <div>
                          <p className="text-xs text-gray-400">Opening Hours</p>
                          <p className="text-sm font-semibold text-gray-800">{salon.openingHours}</p>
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
                  <img src={salon.image} alt={salon.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <p className="font-bold text-gray-900">{salon.name}</p>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-semibold text-gray-700">{salon.rating}</span>
                      <span className="text-xs text-gray-400">({salon.totalReviews})</span>
                    </div>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <Clock size={10} /> {salon.openingHours}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-bold text-gray-700 mb-3">Select Service</p>
                <div className="space-y-2 mb-4 max-h-64 overflow-y-auto scrollbar-hide">
                  {salon.services.map((service) => (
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
                      ₹{(selectedService || salon.services[0])?.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  id="book-salon-btn"
                  onClick={handleBook}
                  className="w-full py-3.5 rounded-xl text-sm font-bold text-white shadow-md hover:shadow-lg transition-all bg-primary-500 hover:bg-primary-600 active:scale-95"
                >
                  Book Now
                </button>

                <div className="mt-3 p-3 bg-primary-50 rounded-xl">
                  <p className="text-xs text-primary-700 text-center">At {salon.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky book button */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-4 z-40 lg:hidden">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-3 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400">Starting from</p>
              <p className="text-lg font-extrabold text-primary-600">
                ₹{selectedService ? selectedService.price.toLocaleString() : salon.services[0]?.price.toLocaleString()}
              </p>
            </div>
            <button
              onClick={handleBook}
              className="px-6 py-3 rounded-xl text-sm font-bold text-white shadow-md bg-primary-500 hover:bg-primary-600 transition-all active:scale-95"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
