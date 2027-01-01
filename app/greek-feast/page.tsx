'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import PageHero, { heroActionClass } from '@/components/PageHero';
import DiningNotes from '@/components/DiningNotes';

const DISHES = [
  { name: 'Taramasalata', desc: 'Whipped white cod roe' },
  { name: 'Pita Bread', desc: 'Warm garlic rubbed' },
  { name: 'Kalamari', desc: 'Crispy flash fried' },
  { name: 'Lamb Shoulder', desc: '12-hour slow roasted' },
  { name: 'Greek Salad', desc: 'Dodoni feta & Kalamata' },
  { name: 'Lemon Patatas', desc: 'Oregano pan juices' },
  { name: 'Bougatsa', desc: 'Warm custard phyllo' },
];

const ADD_ONS = [
  { name: 'Oyster', price: '$7' },
  { name: 'Baby Yiros', price: '$10' },
  { name: 'Octopus', price: '$12' },
  { name: 'Saganaki', price: '$14' },
  { name: 'Grilled King Prawn', price: '$14' },
];

export default function GreekFeastPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <PageHero
          image="/images/gallery/img-20.webp"
          alt="Dinner being served to a table on the terrace at night"
          imageClassName="object-[center_15%]"
          title={
            <>
              First in <span className="block">Greek Feast</span>
            </>
          }
          text="Dine between 11am and 6pm, any day of the week, and share a seven-piece banquet for $64 per person."
          action={
            <button type="button" onClick={() => setBookingOpen(true)} className={heroActionClass}>
              Book the feast
            </button>
          }
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <section
            aria-labelledby="dishes-title"
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center"
          >
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[34rem] rounded-3xl overflow-hidden">
              <Image
                src="/images/greek-feast.webp"
                alt="The feast laid out on a table: lamb, kalamari, Greek salad, pita and dessert"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <h2 id="dishes-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
                Seven dishes to share
              </h2>
              <p className="mt-4 text-base sm:text-lg text-gray leading-relaxed text-pretty">
                For the whole table only, from 2 to 12 people.
              </p>
              <ul className="mt-8 sm:mt-10 grid grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-7 sm:gap-y-8">
                {DISHES.map((dish) => (
                  <li key={dish.name}>
                    <h3 className="text-[1.35rem] sm:text-2xl font-serif leading-tight">{dish.name}</h3>
                    <p className="mt-1.5 text-[15px] sm:text-base text-gray leading-relaxed">{dish.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section aria-labelledby="extras-title" className="bg-coral-light">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div>
              <h2 id="extras-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
                Add to your feast
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty">
                Make it bigger with any of these. Prices are extra, per person.
              </p>
              <ul className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">
                {ADD_ONS.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-6 text-[1.35rem] sm:text-2xl font-serif leading-tight"
                  >
                    {item.name}
                    <span className="text-[#1c6b5e]">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[30rem] rounded-3xl overflow-hidden order-first lg:order-last">
              <Image
                src="/images/saganaki.jpg"
                alt="Saganaki, pan-fried cheese with honey and sesame"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <DiningNotes />
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
