'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import PageHero, { heroActionClass } from '@/components/PageHero';
import DiningNotes from '@/components/DiningNotes';
import { DishList } from '@/components/MenuSection';

const LUNCH_DISHES = [
  {
    name: 'Soutzoukakia',
    price: '$29',
    desc: 'Home made puffy pita lamb, beef rissole with spicy sauce',
  },
  {
    name: 'Peynirli',
    price: '$29',
    desc: 'Beloved boat-shaped Greek pastry with kasseri cheese, capsicum and spinach',
    tag: 'Vegetarian',
  },
  {
    name: 'Pastitsio',
    price: '$29',
    desc: 'Baked pasta with ground meat and bechamel sauce',
  },
  {
    name: 'Chicken Souvlaki Roll',
    price: '$28',
    desc: 'Charcoal grilled chicken, tzatziki, tomato, onions + Greek Draught Beer or Wine',
    tag: 'Includes beverage',
  },
];

export default function LunchSpecialsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <PageHero
          image="/images/gallery/img-6.webp"
          alt="Guests dining in the main room"
          title="Lunch specials"
          text="Greek favourites for your lunch break. Monday to Friday, 11am to 4pm."
          action={
            <button type="button" onClick={() => setBookingOpen(true)} className={heroActionClass}>
              Book for lunch
            </button>
          }
        />

        <section
          aria-labelledby="lunch-title"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          <div>
            <h2 id="lunch-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
              What&apos;s for lunch
            </h2>
            <DishList items={LUNCH_DISHES} className="mt-8 sm:mt-10 space-y-7 sm:space-y-9" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-[32rem] rounded-2xl sm:rounded-3xl overflow-hidden">
              <Image
                src="/images/img-3.webp"
                alt="Warm pita, fresh salad, chips and tzatziki on a plate"
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-[32rem] rounded-2xl sm:rounded-3xl overflow-hidden">
              <Image
                src="/images/img-4.webp"
                alt="Grilled chicken souvlaki pulled off the skewer"
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <DiningNotes className="bg-coral-light" />
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
