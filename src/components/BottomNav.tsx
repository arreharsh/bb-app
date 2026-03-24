'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Scissors, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

const navItems = [
  { href: '/',        icon: Home,     label: 'Home'    },
  { href: '/artists', icon: Users,    label: 'Artists' },
  { href: '/salons',  icon: Scissors, label: 'Salons'  },
  { href: '/booking', icon: Calendar, label: 'Booking' },
 
];

export function BottomNav() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);

  const lastScrollY   = useRef(0);
  const ticking       = useRef(false);
  const hideTimer     = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimer   = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta    = currentY - lastScrollY.current;
        lastScrollY.current = currentY;
        ticking.current = false;

        // ── Hide on scroll-down (after 60px from top) ──
        if (delta > 8 && currentY > 60) {
          setVisible(false);
          // Clear any pending re-show timer
          if (hideTimer.current) clearTimeout(hideTimer.current);
        }

        // ── Show immediately on scroll-up ──
        if (delta < -8) {
          setVisible(true);
          if (hideTimer.current) clearTimeout(hideTimer.current);
        }

        // ── Re-show after scrolling stops (1.5 s of inactivity) ──
        if (scrollTimer.current) clearTimeout(scrollTimer.current);
        scrollTimer.current = setTimeout(() => {
          setVisible(true);
        }, 1500);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (hideTimer.current)   clearTimeout(hideTimer.current);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, []); // ← empty deps: registers only once, never re-registers

  // ── Always reset to visible when the route changes ──
  useEffect(() => {
    setVisible(true);
    lastScrollY.current = 0;
  }, [pathname]);

  // Hide completely on auth page
  if (pathname === '/auth') return null;

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 lg:hidden ',
        'transition-transform duration-300 ease-in-out will-change-transform',
        visible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="glass border-t border-gray-100 px-2 py-2 pt-1 shadow-[0_-4px_10px_rgba(0,0,0,0.08)] rounded-t-2xl bottom-safe">
        <div className="flex items-center justify-around">
          {navItems.map(({ href, icon: Icon, label }) => {
            // Exact match for home; prefix match for the rest
            const isActive =
              href === '/'
                ? pathname === '/'
                : pathname === href || pathname.startsWith(href + '/');

            return (
              <Link
                key={href}
                href={href}
                id={`nav-${label.toLowerCase()}`}
                prefetch={true}
              >
                <button className="flex flex-col items-center gap-1 px-4 py-1 relative group">
                  {isActive && (
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-primary-500 rounded-full" />
                  )}
                  <Icon
                    size={22}
                    className={cn(
                      'transition-all duration-200',
                      isActive
                        ? 'text-primary-500 scale-110'
                        : 'text-gray-400 group-hover:text-gray-600'
                    )}
                    strokeWidth={isActive ? 2.5 : 1.75}
                  />
                  <span
                    className={cn(
                      'text-[10px] font-semibold transition-colors duration-200',
                      isActive ? 'text-primary-500' : 'text-gray-400'
                    )}
                  >
                    {label}
                  </span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
