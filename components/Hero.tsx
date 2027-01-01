'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Star, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

const HERO_IMAGES = [
  {
    src: '/images/hero-cocktail.jpg',
    caption: 'A raspberry-topped cocktail raised in the garden terrace',
  },
  {
    src: '/images/gallery/img-20.webp',
    caption: 'Dinner being served on the terrace at night',
  },
  {
    src: '/images/gallery/img-6.webp',
    caption: 'Guests dining in the main room',
  },
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-svh flex flex-col justify-center sm:justify-end tablet:justify-center overflow-hidden bg-[#0b1a28] pt-28 pb-16 sm:pb-20">
      {/* Background slideshow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {HERO_IMAGES.map((slide, index) => (
          <div
            key={slide.src}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.caption}
              fill
              sizes="100vw"
              preload={index === 0}
              className="object-cover object-center"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a28] via-[#0b1a28]/45 to-[#0b1a28]/45" />
        {/* Even shade behind centred text on phones and upright tablets, left-weighted elsewhere */}
        <div className="absolute inset-0 bg-[#0b1a28]/35 sm:bg-transparent tablet:bg-[#0b1a28]/25 sm:bg-gradient-to-r tablet:bg-none sm:from-[#0b1a28]/65 sm:to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-4xl space-y-6 tablet:space-y-8 max-sm:text-center tablet:text-center tablet:mx-auto animate-fade-in-up">
          <h1 className="text-[2.75rem] sm:text-6xl lg:text-[5.25rem] tablet:text-[clamp(4rem,8.6vw,5.5rem)] font-serif text-white leading-[1.06] text-balance">
            Greek passion meets riverside luxury
          </h1>

          <p className="text-lg sm:text-[1.4rem] font-medium text-white leading-normal max-w-xl tablet:max-w-2xl tablet:mx-auto tablet:text-2xl tablet:leading-normal text-pretty">
            Authentic Greek food and long, easy evenings overlooking the Brisbane River and Story
            Bridge.
          </p>

          <div className="flex flex-wrap items-center max-sm:justify-center tablet:justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-white">
            <span className="flex gap-0.5 sm:gap-1 text-[#ffb921]" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              ))}
            </span>
            <span className="text-[15px] sm:text-lg">
              <strong className="font-bold">4.9</strong> from 700+ Google reviews
            </span>
          </div>

          <div className="flex flex-wrap items-center max-sm:justify-center tablet:justify-center gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="bg-mint hover:bg-white text-[#0b1a28] font-semibold text-[15px] min-h-[46px] sm:min-h-[48px] tablet:min-h-[54px] tablet:px-7 tablet:text-base justify-center whitespace-nowrap px-4 sm:px-6 rounded-full shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] transition-colors cursor-pointer flex items-center gap-2 sm:gap-2.5"
            >
              <Calendar className="w-4 h-4" />
              Reserve a table
            </button>
            <a
              href="#menu"
              className="group bg-[#0b1a28]/40 text-white hover:bg-white hover:text-[#0b1a28] font-semibold text-[15px] min-h-[46px] sm:min-h-[48px] tablet:min-h-[54px] tablet:px-7 tablet:text-base justify-center whitespace-nowrap px-4 sm:px-6 rounded-full border border-white transition-colors flex items-center gap-2 sm:gap-2.5"
            >
              View menu
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
