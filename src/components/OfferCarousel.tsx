"use client";

import { useEffect, useState, useRef } from "react";
import { mockOffers } from "@/lib/mockData";
import Image from "next/image";

type Offer = {
  id: string;
  image_url: string;
};

export function OfferCarousel() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [current, setCurrent] = useState(1); // 👈 start from 1
  const [isDragging, setIsDragging] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);

  const startX = useRef(0);
  const currentTranslate = useRef(0);
  const moved = useRef(false);

  useEffect(() => {
    setOffers(mockOffers);
  }, []);

  // infinite array (clone first & last)
  const extendedOffers =
    offers.length > 0
      ? [offers[offers.length - 1], ...offers, offers[0]]
      : [];

  // FIX: NO FLICKER LOOP RESET
  useEffect(() => {
    if (offers.length === 0) return;

    // fake first (clone of last)
    if (current === 0) {
      setEnableTransition(false);
      setCurrent(offers.length);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
    }

    //  fake last (clone of first)
    if (current === offers.length + 1) {
      setEnableTransition(false);
      setCurrent(1);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
    }
  }, [current, offers]);

  // TOUCH START
  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    moved.current = false;
  };

  // TOUCH MOVE
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) setIsDragging(true);

    const currentX = e.touches[0].clientX;
    const diff = currentX - startX.current;

    if (Math.abs(diff) > 5) moved.current = true;

    currentTranslate.current =
      -current * 100 + (diff / window.innerWidth) * 100;
  };

  // TOUCH END
  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsDragging(false);

    const endX = e.changedTouches[0].clientX;
    const diff = startX.current - endX;

    if (diff > 50) {
      setCurrent((prev) => prev + 1);
    } else if (diff < -50) {
      setCurrent((prev) => prev - 1);
    }

    currentTranslate.current = 0;
  };

  
  const handleClick = (offer: Offer) => {
    if (moved.current) return;

    alert(`Clicked: ${offer.id}`);
    // 👉 router.push(`/offers/${offer.id}`)
  };

  if (offers.length === 0) return null;

  return (
    <div className="mx-5 mt-4">
      {/* CAROUSEL */}
      <div
        className="relative overflow-hidden rounded-2xl h-44 shadow-sm"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={`flex h-full ${
            isDragging
              ? ""
              : enableTransition
              ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : ""
          }`}
          style={{
            transform: `translateX(${
              isDragging
                ? currentTranslate.current + "%"
                : -current * 100 + "%"
            })`,
          }}
        >
          {extendedOffers.map((offer, i) => (
            <div
              key={i}
              className="min-w-full h-full relative"
              onClick={() => handleClick(offer)}
            >
              <Image
                width={1000}
                height={400}
                src={offer.image_url}
                alt="offer"
                className="w-full h-full object-cover"
                priority={i === 1} 
              />
            </div>
          ))}
        </div>
      </div>

      {/* DOTS */}
      <div className="flex justify-center mt-3 gap-1.5">
        {offers.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i + 1)}
            className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
              i + 1 === current
                ? "w-5 bg-primary-500"
                : "w-2 bg-primary-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}