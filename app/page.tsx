'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import CrowdFavourites from '@/components/CrowdFavourites';
import MenuSection from '@/components/MenuSection';
import FeastBanner from '@/components/FeastBanner';
import FunctionsSection from '@/components/FunctionsSection';
import VisitSection from '@/components/VisitSection';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = () => setBookingOpen(true);

  return (
    <>
      <Header onOpenBooking={openBooking} />
      <main>
        <Hero onOpenBooking={openBooking} />
        <AboutSection />
        <CrowdFavourites />
        <FeastBanner onOpenBooking={openBooking} />
        <MenuSection showTabs onOpenBooking={openBooking} />
        <FunctionsSection />
        <VisitSection onOpenBooking={openBooking} />
      </main>
      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
