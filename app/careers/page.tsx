'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

const EMAIL = 'tassisgroupqld@gmail.com';

export default function CareersPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Header darkText={true} onOpenBooking={() => setBookingOpen(true)} />

      {/* Top padding matches the height of the fixed header */}
      <main className="bg-coral-light text-charcoal pt-[70px] sm:pt-[72px] grid grid-cols-1 lg:grid-cols-2 lg:min-h-[min(100dvh,58rem)]">
        <div className="px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 py-14 sm:py-20 flex flex-col justify-center items-start">
          <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl font-serif leading-[1.05]">Work at Opa</h1>
          <p className="mt-5 max-w-xl text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">
            We pride ourselves on the quality of our food and service.
          </p>
          <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-pretty">
            If you&apos;re a passionate hospitality professional looking for a new opportunity, email us a copy of
            your CV.
          </p>
          <a
            href={`mailto:${EMAIL}?subject=Careers%20at%20Opa%20Bar%20-%20CV%20Application`}
            className="mt-8 inline-flex items-center bg-charcoal hover:bg-black text-white font-semibold text-[15px] min-h-[48px] px-7 rounded-full transition-colors"
          >
            Send your CV
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-4 inline-flex items-center min-h-[44px] text-base sm:text-lg font-semibold hover:text-[#1c6b5e] transition-colors"
          >
            {EMAIL}
          </a>
        </div>

        <div className="relative min-h-[26rem] sm:min-h-[36rem] lg:min-h-0">
          <Image
            src="/images/img-12.webp"
            alt="A waiter carrying plates through the busy dining room"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
            className="object-cover object-[center_40%]"
          />
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
