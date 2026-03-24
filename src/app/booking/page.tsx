'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Calendar, Clock, MapPin, Sparkles, Home } from 'lucide-react';
import { mockArtists, mockSalons, timeSlots } from '@/lib/mockData';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const STEPS = ['Service', 'Date & Time', 'Details', 'Confirm'];

function getDates() {
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      full: d.toISOString().split('T')[0],
      isToday: i === 0,
    };
  });
}

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get('type') as 'artist' | 'salon' | null;
  const providerId = searchParams.get('id');
  const serviceId = searchParams.get('service');

  const [step, setStep] = useState(0);
  const [selectedServiceId, setSelectedServiceId] = useState(serviceId || '');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const provider = useMemo(() => {
    if (type === 'artist') return mockArtists.find((a) => a.id === providerId);
    if (type === 'salon') return mockSalons.find((s) => s.id === providerId);
    return null;
  }, [type, providerId]);

  const services = provider?.services ?? [];
  const selectedService = services.find((s) => s.id === selectedServiceId) ?? services[0];
  const dates = getDates();

  const canProceed = [
    !!selectedServiceId,
    !!selectedDate && !!selectedTime,
    type === 'artist' ? address.length > 5 : true,
    true,
  ];

  // ── Confirmed screen 
  if (isBooked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center max-w-sm w-full bg-white rounded-3xl p-8 card-shadow">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mx-auto mb-6 shadow-lg pink-glow">
            <CheckCircle2 size={44} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-500 text-sm mb-6">
            Your appointment with <span className="font-semibold text-gray-800">{provider?.name}</span> is all set.
          </p>
          <div className="bg-gray-50 rounded-2xl p-4 text-left space-y-3 mb-6">
            {[
              { label: 'Service', value: selectedService?.name },
              { label: 'Date', value: selectedDate },
              { label: 'Time', value: timeSlots.find((t) => t.time === selectedTime)?.label },
            ].map((row) => (
              <div key={row.label} className="flex justify-between text-sm">
                <span className="text-gray-400">{row.label}</span>
                <span className="font-semibold text-gray-800">{row.value}</span>
              </div>
            ))}
            <div className="h-px  border-b-2 border-dashed" />
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Total</span>
              <span className="text-lg font-extrabold text-primary-600">₹{selectedService?.price.toLocaleString()}</span>
            </div>
          </div>
          <button
            id="view-bookings-btn"
            onClick={() => router.push('/profile')}
            className="w-full py-3.5 rounded-xl font-bold text-white bg-primary-500 hover:bg-primary-600 shadow-md mb-3"
          >
            View My Bookings
          </button>
          <button onClick={() => router.push('/')} className="w-full py-3 rounded-xl font-semibold text-gray-600 border border-gray-200 text-sm">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <Home size={48} className="text-primary-200 mx-auto mb-4" />
          <p className="text-gray-600 font-semibold mb-4">Choose a provider first</p>
          <button onClick={() => router.push('/artists')} className="text-primary-500 font-semibold text-sm">
            Browse Artists
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 lg:top-[65px] z-30">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 pt-5 pb-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => (step > 0 ? setStep(step - 1) : router.back())}
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <ArrowLeft size={16} className="text-gray-600" />
            </button>
            <h1 className="text-base font-extrabold text-gray-900 flex-1">Book Appointment</h1>
          </div>

          {/* Stepper */}
          <div className="flex items-center">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all',
                    i < step ? 'bg-primary-500 text-white' :
                    i === step ? 'bg-primary-500 text-white ring-2 ring-primary-200' :
                    'bg-gray-100 text-gray-400'
                  )}>
                    {i < step ? <CheckCircle2 size={12} /> : i + 1}
                  </div>
                  <span className={cn('text-[9px] mt-0.5 font-medium', i === step ? 'text-primary-600' : 'text-gray-400')}>{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={cn('flex-1 h-0.5 mx-1 mb-3', i < step ? 'bg-primary-400' : 'bg-gray-200')} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto lg:px-8 lg:py-6">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Provider Card */}
            <div className="mx-4 lg:mx-0 mt-4 bg-white rounded-2xl p-3 card-shadow flex items-center gap-3">
              <Image
                width= {144}
                height ={60}
                src={type === 'artist' ? (provider as any).avatar : (provider as any).image}
                alt={provider.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm font-bold text-gray-900">{provider.name}</p>
                <p className="text-xs text-gray-400">{type === 'artist' ? 'Home Artist' : 'Salon'}</p>
              </div>
              <div className="ml-auto">
                <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full font-semibold">
                  {type === 'artist' ? 'Home Service' : 'At Salon'}
                </span>
              </div>
            </div>

            <div className="px-4 lg:px-0 mt-4 pb-32 lg:pb-0">
              {/* STEP 0 — Service */}
              {step === 0 && (
                <div className="space-y-3">
                  <h2 className="text-sm font-bold text-gray-700 mb-3">Choose a Service</h2>
                  {services.map((service) => (
                    <button
                      key={service.id}
                      id={`booking-service-${service.id}`}
                      onClick={() => setSelectedServiceId(service.id)}
                      className={cn(
                        'w-full text-left bg-white rounded-2xl p-4 card-shadow transition-all border-2',
                        selectedServiceId === service.id ? 'border-primary-500 bg-primary-50/30' : 'border-transparent'
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-bold text-gray-900 mb-0.5">{service.name}</p>
                          <p className="text-xs text-gray-500 mb-1">{service.description}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <Clock size={11} />{service.duration} min
                          </div>
                        </div>
                        <div className="text-right ml-3 shrink-0">
                          <p className="text-base font-extrabold text-primary-600">₹{service.price.toLocaleString()}</p>
                          <div className={cn('w-5 h-5 rounded-full border-2 mt-2 ml-auto',
                            selectedServiceId === service.id ? 'border-primary-500 bg-primary-500' : 'border-gray-300')}>
                            {selectedServiceId === service.id && (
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

              {/* STEP 1 — Date & Time */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                      <Calendar size={14} className="text-primary-500" /> Select Date
                    </h2>
                    <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 lg:flex-wrap lg:overflow-visible">
                      {dates.map((d) => (
                        <button
                          key={d.full}
                          id={`date-${d.full}`}
                          onClick={() => setSelectedDate(d.full)}
                          className={cn(
                            'shrink-0 flex flex-col items-center py-3 px-4 rounded-2xl transition-all border-2',
                            selectedDate === d.full
                              ? 'bg-primary-500 text-white border-primary-500 shadow-md'
                              : 'bg-white border-gray-100 text-gray-600 card-shadow'
                          )}
                        >
                          <span className={cn('text-[10px] font-medium mb-1', selectedDate === d.full ? 'text-white/70' : 'text-gray-400')}>
                            {d.isToday ? 'Today' : d.day}
                          </span>
                          <span className="text-lg font-extrabold">{d.date}</span>
                          <span className={cn('text-[10px]', selectedDate === d.full ? 'text-white/70' : 'text-gray-400')}>{d.month}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  {selectedDate && (
                    <div>
                      <h2 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <Clock size={14} className="text-primary-500" /> Select Time
                      </h2>
                      <div className="grid grid-cols-3 lg:grid-cols-4 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.time}
                            id={`time-${slot.time}`}
                            disabled={!slot.available}
                            onClick={() => slot.available && setSelectedTime(slot.time)}
                            className={cn(
                              'py-2.5 rounded-xl text-xs font-semibold transition-all border',
                              !slot.available ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed' :
                              selectedTime === slot.time ? 'bg-primary-500 text-white border-primary-500 shadow-md' :
                              'bg-white text-gray-600 border-gray-200 hover:border-primary-300'
                            )}
                          >
                            {slot.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2 — Details */}
              {step === 2 && (
                <div className="space-y-4">
                  {type === 'artist' && (
                    <div>
                      <h2 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <MapPin size={14} className="text-primary-500" /> Your Address
                      </h2>
                      <textarea
                        id="booking-address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter your full address for home service..."
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 transition-colors resize-none"
                        rows={3}
                      />
                    </div>
                  )}
                  <div>
                    <h2 className="text-sm font-bold text-gray-700 mb-3">Additional Notes</h2>
                    <textarea
                      id="booking-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any specific requests or preferences..."
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 transition-colors resize-none"
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {/* STEP 3 — Confirm */}
              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="text-sm font-bold text-gray-700 mb-3">Review Your Booking</h2>
                  <div className="bg-white rounded-2xl p-4 card-shadow space-y-3">
                    {[
                      { label: 'Provider', value: provider.name },
                      { label: 'Service', value: selectedService?.name },
                      { label: 'Date', value: selectedDate },
                      { label: 'Time', value: timeSlots.find((t) => t.time === selectedTime)?.label },
                      ...(type === 'artist' ? [{ label: 'Address', value: address }] : []),
                      ...(notes ? [{ label: 'Notes', value: notes }] : []),
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between text-sm">
                        <span className="text-gray-400">{row.label}</span>
                        <span className="font-semibold text-gray-800 text-right max-w-[60%]">{row.value}</span>
                      </div>
                    ))}
                    <div className="h-px bg-gray-100" />
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">Total</span>
                      <span className="text-lg font-extrabold text-primary-600">₹{selectedService?.price.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="bg-primary-50 rounded-2xl p-3 flex items-start gap-2">
                    <Sparkles size={14} className="text-primary-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-primary-700">Free cancellation up to 24 hours before your appointment.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Right: Summary sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-[130px]">
              <div className="bg-white rounded-2xl card-shadow p-5 border border-gray-100 mt-4">
                <h3 className="text-sm font-bold text-gray-900 mb-4">Booking Summary</h3>
                <div className="space-y-3 mb-4">
                  {[
                    { label: 'Provider', value: provider.name },
                    { label: 'Type', value: type === 'artist' ? 'Home Service' : 'At Salon' },
                    { label: 'Service', value: selectedService?.name || '—' },
                    { label: 'Date', value: selectedDate || '—' },
                    { label: 'Time', value: timeSlots.find((t) => t.time === selectedTime)?.label || '—' },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-gray-400">{row.label}</span>
                      <span className="font-semibold text-gray-800 text-right max-w-[55%] truncate">{row.value}</span>
                    </div>
                  ))}
                  <div className="h-px bg-gray-100" />
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Total</span>
                    <span className="text-lg font-extrabold text-primary-600">
                      ₹{selectedService?.price.toLocaleString() || '—'}
                    </span>
                  </div>
                </div>

                <button
                  id={step === 3 ? 'confirm-booking-btn' : 'next-step-btn'}
                  disabled={!canProceed[step]}
                  onClick={() => step < 3 ? setStep(step + 1) : setIsBooked(true)}
                  className={cn(
                    'w-full py-3.5 rounded-xl bg-primary-500 hover:bg-primary-600 font-bold text-white shadow-md transition-all',
                    canProceed[step] ? 'opacity-100 hover:shadow-lg active:scale-[0.98]' : 'opacity-40 cursor-not-allowed'
                  )}
                >
                  {step === 3 ? 'Confirm Booking' : 'Continue'}
                </button>

                <div className="mt-3 p-3 bg-primary-50 rounded-xl">
                  <p className="text-xs text-primary-700 text-center">Free cancellation up to 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile CTA */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-4 z-40 lg:hidden">
        <button
          id={step === 3 ? 'confirm-booking-btn-mobile' : 'next-step-btn-mobile'}
          disabled={!canProceed[step]}
          onClick={() => step < 3 ? setStep(step + 1) : setIsBooked(true)}
          className={cn(
            'w-full py-4 rounded-2xl font-bold text-white shadow-md transition-all',
            canProceed[step] ? 'opacity-100 hover:shadow-lg active:scale-[0.98]' : 'opacity-40 cursor-not-allowed'
          )}
          style={{ background: 'linear-gradient(135deg, #f472b6, #ec4899, #db2777)' }}
        >
          {step === 3 ? 'Confirm Booking' : 'Continue'}
        </button>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-400">Loading...</div>}>
      <BookingContent />
    </Suspense>
  );
}
