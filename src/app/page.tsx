"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  User,
  ChevronRight,
  TrendingUp,
  MapPin,
  Sparkles,
  Users,
  Scissors,
  Star,
} from "lucide-react";
import Link from "next/link";
import  {OfferCarousel}  from "@/components/OfferCarousel";
import Navigation from "next/navigation";
import { LocationSelector } from "@/components/LocationSelector";
import { ArtistCard } from "@/components/ArtistCard";
import { SalonCard } from "@/components/SalonCard";
import { SkeletonList } from "@/components/SkeletonCard";
import { useLocation } from "@/lib/context";
import { mockArtists, mockSalons, categories } from "@/lib/mockData";
import { filterArtistsByDistance, sortSalonsByDistance } from "@/lib/haversine";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ReactNode> = {
  Makeup: <Sparkles size={22} />,
  Hair: <Scissors size={22} />,
  Nails: <Star size={22} />,
  Skincare: <Star size={22} />,
  Lashes: <Star size={22} />,
  Brows: <Star size={22} />,
};

// Module-level flag — persists across tab switches (client-side navigation)
let hasLoadedOnce = false;

export default function HomePage() {
  const { userLocation } = useLocation();
  const [isLoading, setIsLoading] = useState(!hasLoadedOnce);
  const navigate = Navigation.useRouter();

  useEffect(() => {
    if (!hasLoadedOnce) {
      const t = setTimeout(() => {
        setIsLoading(false);
        hasLoadedOnce = true;
      }, 800);
      return () => clearTimeout(t);
    }
  }, []);

  const [displayText, setDisplayText] = useState("");

  const texts = [
    "Search artists, salons, services...",
    "Find makeup artists near you...",
    "Book hair stylists today...",
    "Discover nail artists...",
  ];

  useEffect(() => {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingSpeed = 80;
    const deletingSpeed = 40;
    const pauseTime = 1200;

    const type = () => {
      const currentText = texts[textIndex];

      if (!isDeleting) {
        setDisplayText(currentText.slice(0, charIndex + 1));
        charIndex++;

        if (charIndex === currentText.length) {
          isDeleting = true;
          setTimeout(type, pauseTime);
          return;
        }
      } else {
        setDisplayText(currentText.slice(0, charIndex - 1));
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          textIndex = (textIndex + 1) % texts.length;
        }
      }

      setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
    };

    type();
  }, []);

  const nearbyArtists = useMemo(() => {
    return filterArtistsByDistance(
      mockArtists,
      userLocation.latitude,
      userLocation.longitude,
    )
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 6);
  }, [userLocation]);

  const topSalons = useMemo(() => {
    return sortSalonsByDistance(
      mockSalons,
      userLocation.latitude,
      userLocation.longitude,
    ).slice(0, 5);
  }, [userLocation]);

  const allArtists = useMemo(() => {
    return filterArtistsByDistance(
      mockArtists,
      userLocation.latitude,
      userLocation.longitude,
    ).sort((a, b) => a.distance - b.distance);
  }, [userLocation]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Mobile header (hidden on desktop) ── */}
      <div className="lg:hidden gradient-soft pt-safe pb-4 rounded-b-3xl">
        <div className="px-5 pt-6 pb-3">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-bold pb-1 ml-1">BaddieBlush</span>
              <LocationSelector />
              <h1 className="text-2xl font-extrabold text-gray-900 mt-1">
                Hello, Baddie
              </h1>
              <p className="text-sm text-gray-400">Discover beauty near you</p>
            </div>
            <button
              onClick={() => navigate.push("/profile")}
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center relative"
            >
              <User size={18} className="text-gray-600" />
            </button>
          </div>
          <Link href="/artists" id="home-search-bar">
            <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5 card-shadow">
              <Search size={18} className="text-primary-400" />{" "}
              <div className="h-5 bg-gray-200 w-0.5 rounded-full" />
              <span className="text-gray-400 text-sm">{displayText}</span>
            </div>
          </Link>
        </div>

        {/* Mobile Hero */}
        <OfferCarousel />
        {/* <div
          className="mx-5 mt-4 rounded-3xl overflow-hidden relative h-40"
          style={{
            background:
              "linear-gradient(135deg, #f9a8d4 0%, #ec4899 50%, #e51065 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 70% 50%, white 0%, transparent 60%)",
            }}
          />
          <div className="relative z-10 p-5 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles size={14} className="text-white/80" />
                <span className="text-white/80 text-xs font-medium uppercase tracking-wider">
                  Exclusive Offer
                </span>
              </div>
              <h2 className="text-white font-extrabold text-xl leading-tight">
                20% off on
                <br />
                your first booking!
              </h2>
            </div>
            <Link href="/artists">
              <button
                id="hero-cta-btn"
                className="bg-white text-primary-600 text-xs font-bold px-4 py-2 rounded-full shadow-md w-fit hover:bg-primary-50 transition-colors"
              >
                Book Now
              </button>
            </Link>
          </div>
          <div className="absolute right-4 top-4 opacity-30">
            <div className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-white rounded-full" />
              ))}
            </div>
          </div>
        </div> */}
      </div>

      {/* ── Desktop layout ── */}
      <div className="hidden lg:block bg-white border-b border-gray-100">
        {/* Desktop Hero Banner */}
        <div className="max-w-7xl mx-auto px-8 py-10">
          <div className="flex gap-8 items-center">
            {/* Left: hero text */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-primary-500" />
                <span className="text-xs font-semibold text-primary-500 uppercase tracking-wider">
                  Exclusive Offer
                </span>
              </div>
              <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-3">
                Discover Beauty
                <br />
                <span className="text-primary-500">Near You</span>
              </h1>
              <p className="text-gray-500 text-base mb-6">
                Book top makeup artists, hair stylists, nail artists and luxury
                salons near you.
                <span className="font-semibold text-primary-600">
                  {" "}
                  20% off your first booking!
                </span>
              </p>
              <div className="flex gap-3">
                <Link href="/artists">
                  <button className="gradient-pink text-white font-bold px-6 py-3 rounded-2xl shadow-md hover:opacity-90 transition-opacity">
                    Find Artists
                  </button>
                </Link>
                <Link href="/salons">
                  <button className="bg-gray-100 text-gray-700 font-bold px-6 py-3 rounded-2xl hover:bg-gray-200 transition-colors">
                    Explore Salons
                  </button>
                </Link>
              </div>
            </div>
            {/* Right: stats + categories */}
            <div className="w-80 shrink-0">
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  {
                    label: "Artists",
                    value: "50+",
                    icon: <Users size={20} className="text-primary-500" />,
                  },
                  {
                    label: "Salons",
                    value: "20+",
                    icon: <Scissors size={20} className="text-primary-500" />,
                  },
                  {
                    label: "Reviews",
                    value: "2K+",
                    icon: <Star size={20} className="text-primary-500" />,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl p-3 text-center card-shadow border border-gray-50"
                  >
                    <div className="flex justify-center mb-1">{stat.icon}</div>
                    <p className="text-base font-extrabold text-gray-900">
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div
                className="rounded-2xl p-4 flex items-center gap-3"
                style={{
                  background:
                    "linear-gradient(135deg, #f9a8d4 0%, #ec4899 100%)",
                }}
              >
                <Sparkles size={24} className="text-white shrink-0" />
                <div>
                  <p className="text-white font-bold text-sm">
                    Become a BaddieBlush Artist
                  </p>
                  <p className="text-white/80 text-xs">
                    Earn more, set your own schedule
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content (shared mobile + desktop) ── */}
      <div className="max-w-7xl mx-auto lg:px-8">
        {/* Categories */}
        <div className="mt-6 px-5 lg:px-0">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900">Services</h2>
            <Link
              href="/artists"
              className="text-xs text-primary-500 font-semibold flex items-center gap-0.5"
            >
              See all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 lg:overflow-visible lg:flex-wrap">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/artists?category=${cat.label}`}
                id={`cat-${cat.id}`}
              >
                <button className="flex flex-col items-center gap-2 shrink-0">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm transition-transform hover:scale-105 active:scale-95",
                      cat.color,
                    )}
                  >
                    {categoryIcons[cat.label] ?? <Star size={22} />}
                  </div>
                  <span className="text-xs font-medium text-gray-600 whitespace-nowrap">
                    {cat.label}
                  </span>
                </button>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop two-column: Artists + Salons side by side */}
        <div className="mt-8 lg:grid lg:grid-cols-5 lg:gap-8">
          {/* Left: Nearby Artists (wider) */}
          <div className="lg:col-span-3 px-5 lg:px-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-gray-900">
                  Nearby Artists
                </h2>
                <div className="flex items-center gap-0.5 bg-green-50 rounded-full px-2 py-0.5">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[10px] text-green-600 font-medium">
                    {nearbyArtists.length} available
                  </span>
                </div>
              </div>
              <Link
                href="/artists"
                className="text-xs text-primary-500 font-semibold flex items-center gap-0.5"
              >
                See all <ChevronRight size={12} />
              </Link>
            </div>

            {isLoading ? (
              <SkeletonList count={3} variant="artist" />
            ) : nearbyArtists.length === 0 ? (
              <div className="text-center py-8 bg-white rounded-2xl card-shadow">
                <MapPin size={32} className="text-primary-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  No artists available in this area
                </p>
              </div>
            ) : (
              <>
                {/* Mobile: horizontal scroll */}
                <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 lg:hidden">
                  {nearbyArtists.map((artist) => (
                    <ArtistCard
                      key={artist.id}
                      artist={artist}
                      variant="horizontal"
                    />
                  ))}
                </div>
                {/* Desktop: 2-col grid */}
                <div className="hidden lg:grid lg:grid-cols-2 gap-3">
                  {allArtists.slice(0, 6).map((artist) => (
                    <ArtistCard
                      key={artist.id}
                      artist={artist}
                      variant="vertical"
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right: Top Salons */}
          <div className="lg:col-span-2 mt-6 lg:mt-0 px-5 lg:px-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-primary-500" />
                <h2 className="text-base font-bold text-gray-900">
                  Top Salons
                </h2>
              </div>
              <Link
                href="/salons"
                className="text-xs text-primary-500 font-semibold flex items-center gap-0.5"
              >
                See all <ChevronRight size={12} />
              </Link>
            </div>
            {isLoading ? (
              <SkeletonList count={3} variant="salon" />
            ) : (
              <div className="space-y-4 space-x-5">
                {topSalons.map((salon) => (
                  <SalonCard key={salon.id} salon={salon} variant="list" />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile stats */}
        <div className="mt-6 mx-5 grid grid-cols-3 gap-3 lg:hidden">
          {[
            {
              label: "Artists",
              value: "50+",
              icon: <Users size={20} className="text-primary-500" />,
            },
            {
              label: "Salons",
              value: "20+",
              icon: <Scissors size={20} className="text-primary-500" />,
            },
            {
              label: "Reviews",
              value: "2K+",
              icon: <Star size={20} className="text-primary-500" />,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-3 text-center card-shadow"
            >
              <div className="flex justify-center mb-1">{stat.icon}</div>
              <p className="text-base font-extrabold text-gray-900">
                {stat.value}
              </p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Promo Banner - mobile only */}
        <div
          className="mt-6 mx-5 mb-4 rounded-3xl p-4 flex items-center gap-4 lg:hidden"
          style={{
            background: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)",
            border: "1px solid #f9a8d4",
          }}
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center shrink-0">
            <Sparkles size={24} className="text-primary-500" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">
              Become a BaddieBlush Artist
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              Earn more, set your own schedule
            </p>
            <button
              id="become-artist-btn"
              className="mt-2 text-xs bg-primary-500 text-white px-3 py-1.5 rounded-full font-semibold hover:bg-primary-600 transition-colors"
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* Desktop: all artists grid */}
        <div className="hidden lg:block mt-10 pb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-gray-900">
              All Artists
            </h2>
            <Link
              href="/artists"
              className="text-sm text-primary-500 font-semibold"
            >
              Browse all →
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {allArtists.slice(6, 12).map((artist) => (
              <ArtistCard key={artist.id} artist={artist} variant="vertical" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
