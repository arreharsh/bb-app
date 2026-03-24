'use client';

import { useState } from 'react';
import { Star, Clock, ChevronRight, Heart, Settings, HelpCircle, LogOut, Edit3, MapPin, Sparkles, CalendarCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { pastBookings } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/authContext';

const menuItems = [
  { icon: Heart,      label: 'Saved Artists',   href: '/artists' },
  { icon: MapPin,     label: 'Saved Addresses', href: '#' },
  { icon: Settings,   label: 'Settings',         href: '#' },
  { icon: HelpCircle, label: 'Help & Support',   href: '#' },
];

const statusStyles: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  confirmed: { bg: 'bg-green-100', text: 'text-green-600', icon: <CheckCircle2 size={10} /> },
  completed: { bg: 'bg-gray-100',  text: 'text-gray-500',  icon: <CheckCircle2 size={10} /> },
  cancelled: { bg: 'bg-red-100',   text: 'text-red-500',   icon: <CheckCircle2 size={10} /> },
  pending:   { bg: 'bg-amber-100', text: 'text-amber-600', icon: <Clock size={10} /> },
};

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcoming  = pastBookings.filter((b) => b.status === 'confirmed');
  const completed = pastBookings.filter((b) => b.status === 'completed');
  const displayed = activeTab === 'upcoming' ? upcoming : completed;

  const handleLogout = () => {
    logout();
    router.replace('/auth');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-3xl gradient-pink flex items-center justify-center mb-5 pink-glow">
          <Sparkles size={36} className="text-white" />
        </div>
        <h1 className="text-xl font-extrabold text-gray-900 mb-2">Sign in to your account</h1>
        <p className="text-sm text-gray-500 mb-6">Access your bookings, profile, and more</p>
        <Link href="/auth">
          <button className="gradient-pink text-white font-bold px-8 py-3 rounded-2xl shadow-md hover:opacity-90 transition-opacity">
            Sign In / Sign Up
          </button>
        </Link>
        <Link href="/" className="mt-4 text-sm text-gray-400 hover:text-gray-600 transition-colors">
          Continue as Guest
        </Link>
      </div>
    );
  }

  const initial = user?.name?.charAt(0)?.toUpperCase() ?? 'U';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto lg:px-8 lg:py-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">

          {/* ── Left Sidebar (desktop) ── */}
          <div className="lg:col-span-1">
            {/* Profile Header */}
            <div className="gradient-pink px-5 pt-8 pb-16 lg:pb-6 lg:rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-20"
                style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 50%)' }} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5 lg:mb-4">
                  <h1 className="text-xl font-extrabold text-white">My Profile</h1>
                  <button id="edit-profile-btn" className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                    <Edit3 size={16} className="text-white" />
                  </button>
                </div>
                <div className="flex items-center gap-4 lg:flex-col lg:text-center lg:items-center">
                  <div className="relative">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl border-2 border-white/50 object-cover" />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl border-2 border-white/50 bg-white/20 flex items-center justify-center">
                        <span className="text-2xl font-extrabold text-white">{initial}</span>
                      </div>
                    )}
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
                  </div>
                  <div className="lg:mt-2">
                    <h2 className="text-lg font-extrabold text-white">{user?.name}</h2>
                    <p className="text-white/70 text-xs">{user?.email}</p>
                    <div className="flex items-center gap-1.5 mt-1 lg:justify-center">
                      <Sparkles size={11} className="text-white/70" />
                      <span className="text-white/70 text-xs">Member since {user?.memberSince}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats (visible on desktop sidebar, overlapping header on mobile) */}
            <div className="mx-4 -mt-8 lg:mx-0 lg:-mt-4 grid grid-cols-3 gap-3 relative z-10">
              {[
                { label: 'Bookings',  value: pastBookings.length, icon: <CalendarCheck size={18} className="text-primary-500" /> },
                { label: 'Completed', value: completed.length,    icon: <CheckCircle2  size={18} className="text-green-500" /> },
                { label: 'Upcoming',  value: upcoming.length,     icon: <Clock         size={18} className="text-amber-500" /> },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl py-3 px-2 text-center card-shadow">
                  <div className="flex justify-center mb-1">{stat.icon}</div>
                  <p className="text-xl font-extrabold text-gray-900">{stat.value}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Menu (desktop sidebar) */}
            <div className="hidden lg:block mt-6">
              <div className="bg-white rounded-2xl card-shadow overflow-hidden">
                {menuItems.map((item, i) => (
                  <Link key={item.label} href={item.href}>
                    <button
                      id={`menu-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      className={cn(
                        'flex items-center gap-4 w-full px-4 py-3.5 hover:bg-primary-50 transition-colors',
                        i < menuItems.length - 1 && 'border-b border-gray-50'
                      )}
                    >
                      <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center">
                        <item.icon size={15} className="text-primary-500" />
                      </div>
                      <span className="text-sm font-semibold text-gray-800 flex-1 text-left">{item.label}</span>
                      <ChevronRight size={13} className="text-gray-300" />
                    </button>
                  </Link>
                ))}
              </div>

              <button
                id="sign-out-btn"
                onClick={handleLogout}
                className="flex items-center gap-3 w-full bg-white rounded-2xl px-4 py-3.5 card-shadow hover:bg-red-50 transition-colors mt-3"
              >
                <div className="w-8 h-8 rounded-xl bg-red-50 flex items-center justify-center">
                  <LogOut size={15} className="text-red-400" />
                </div>
                <span className="text-sm font-semibold text-red-400">Sign Out</span>
              </button>
            </div>
          </div>

          {/* ── Right / Main Content ── */}
          <div className="lg:col-span-3">
            {/* Bookings */}
            <div className="mt-5 px-4 lg:px-0 lg:mt-0">
              <h2 className="text-base font-extrabold text-gray-900 mb-3">My Bookings</h2>
              <div className="flex bg-white rounded-2xl p-1 card-shadow mb-4">
                <button
                  id="tab-upcoming"
                  onClick={() => setActiveTab('upcoming')}
                  className={cn('flex-1 py-2 rounded-xl text-xs font-semibold transition-all',
                    activeTab === 'upcoming' ? 'bg-primary-500 text-white shadow-sm' : 'text-gray-500')}
                >
                  Upcoming ({upcoming.length})
                </button>
                <button
                  id="tab-past"
                  onClick={() => setActiveTab('past')}
                  className={cn('flex-1 py-2 rounded-xl text-xs font-semibold transition-all',
                    activeTab === 'past' ? 'bg-primary-500 text-white shadow-sm' : 'text-gray-500')}
                >
                  Completed ({completed.length})
                </button>
              </div>

              {displayed.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-2xl card-shadow">
                  <CalendarCheck size={36} className="text-primary-200 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-gray-600">No {activeTab} bookings</p>
                  <Link href="/artists">
                    <button className="mt-3 text-xs text-primary-500 font-semibold">Book a Service</button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
                  {displayed.map((booking) => {
                    const st = statusStyles[booking.status] ?? statusStyles.pending;
                    return (
                      <div key={booking.id} id={`booking-${booking.id}`} className="bg-white rounded-2xl p-4 card-shadow">
                        <div className="flex items-center gap-3 mb-3">
                          <img src={booking.providerImage} alt={booking.providerName} className="w-12 h-12 rounded-xl object-cover" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-bold text-gray-900">{booking.providerName}</p>
                              <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full capitalize flex items-center gap-0.5', st.bg, st.text)}>
                                {st.icon} {booking.status}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500">{booking.service.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                          <div className="flex items-center gap-1"><Clock size={11} />{booking.date}</div>
                          <div className="flex items-center gap-1"><Clock size={11} />{booking.time}</div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-extrabold text-primary-600">₹{booking.total.toLocaleString()}</span>
                          <div className="flex gap-2">
                            {booking.status === 'completed' && (
                              <button className="text-xs bg-amber-50 text-amber-600 font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                                <Star size={11} className="fill-amber-400 text-amber-400" /> Rate
                              </button>
                            )}
                            <Link href={booking.providerType === 'artist' ? `/artist/${booking.providerId}` : `/salon/${booking.providerId}`}>
                              <button className="text-xs bg-primary-50 text-primary-600 font-semibold px-3 py-1.5 rounded-full">
                                Book Again
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Menu (shown below bookings on mobile) */}
            <div className="lg:hidden mt-5 mx-4">
              <h2 className="text-base font-extrabold text-gray-900 mb-3">Quick Access</h2>
              <div className="bg-white rounded-2xl card-shadow overflow-hidden">
                {menuItems.map((item, i) => (
                  <Link key={item.label} href={item.href}>
                    <button
                      className={cn(
                        'flex items-center gap-4 w-full px-4 py-4 hover:bg-primary-50 transition-colors',
                        i < menuItems.length - 1 && 'border-b border-gray-50'
                      )}
                    >
                      <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
                        <item.icon size={16} className="text-primary-500" />
                      </div>
                      <span className="text-sm font-semibold text-gray-800 flex-1 text-left">{item.label}</span>
                      <ChevronRight size={14} className="text-gray-300" />
                    </button>
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Sign Out */}
            <div className="lg:hidden mx-4 mt-3 mb-6">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full bg-white rounded-2xl px-4 py-4 card-shadow hover:bg-red-50 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center">
                  <LogOut size={16} className="text-red-400" />
                </div>
                <span className="text-sm font-semibold text-red-400">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
