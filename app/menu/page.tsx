'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import MenuSection from '@/components/MenuSection';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import PageHero, { heroActionClass } from '@/components/PageHero';

function MenuContent() {
  const searchParams = useSearchParams();
  const requestedView = searchParams.get('view');
  const initialView = requestedView === 'banquet' || requestedView === 'lunch' ? requestedView : 'restaurant';

  return <MenuExperience key={initialView} initialView={initialView} />;
}

function MenuExperience({ initialView }: { initialView: 'restaurant' | 'banquet' | 'lunch' }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuView, setMenuView] = useState(initialView);

  return (
    <>
      <Header
        onOpenBooking={() => setBookingOpen(true)}
        onSelectMenuView={(view) => setMenuView(view)}
      />
      <main>
        <PageHero
          image="/images/greek-feast.webp"
          alt="A table of Greek sharing plates"
          title="Our menu"
          text="Fresh Moreton Bay seafood, slow-roasted meats and classic Greek recipes, made for sharing."
          action={
            <button type="button" onClick={() => setBookingOpen(true)} className={heroActionClass}>
              Book a table
            </button>
          }
        />

        {/* Full Menu Section */}
        <MenuSection
          activeMenuView={menuView}
          onSelectMenuView={(view) => setMenuView(view)}
          onOpenBooking={() => setBookingOpen(true)}
        />

      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-charcoal font-serif">Loading Menu...</div>}>
      <MenuContent />
    </Suspense>
  );
}
