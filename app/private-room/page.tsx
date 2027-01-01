'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import PageHero, { heroActionClass } from '@/components/PageHero';
import { CalendarDays, Users, UtensilsCrossed, Wine } from 'lucide-react';

// The table booking window has no private room option, so the page sends people to this form
const ENQUIRY_FORM = '/functions#enquiry-form';

const DETAILS = [
  { icon: Users, title: '15 to 30 guests', text: 'Set apart from the main restaurant' },
  { icon: UtensilsCrossed, title: 'Banquet menus', text: 'Greek dishes to share around the table' },
  { icon: Wine, title: 'Beverage packages', text: 'Bottle service or bar tab also available' },
  { icon: CalendarDays, title: 'Available 7 days', text: 'Minimum spend applies' },
];

export default function PrivateRoomPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <PageHero
          image="/images/img-5.webp"
          alt="The private room set for a long table lunch beside the river"
          title="Private room"
          text="Celebrate your next event in style, with Greek food and fresh air by the river."
          action={
            <Link href={ENQUIRY_FORM} className={heroActionClass}>
              Enquire now
            </Link>
          }
        />

        <section
          aria-labelledby="room-title"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          <div>
            <h2 id="room-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05] text-balance">
              A room of your own
            </h2>
            <p className="mt-5 text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">
              An exclusive space with views of the Story Bridge and Brisbane River.
            </p>
            <ul className="mt-9 space-y-6">
              {DETAILS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-4 sm:gap-5">
                  <Icon className="w-7 h-7 shrink-0 text-[#1c6b5e]" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-[1.35rem] sm:text-2xl font-serif leading-tight">{title}</h3>
                    <p className="mt-1 text-base sm:text-lg text-gray leading-snug">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[36rem] rounded-3xl overflow-hidden">
            <Image
              src="/images/gallery/img-11.webp"
              alt="The long table in the private room, with the round mirror behind it"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-[center_60%]"
            />
          </div>
        </section>

        <section aria-labelledby="plan-title" className="bg-coral-light">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
            <h2 id="plan-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
              Where you&apos;ll be
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty">
              The private room is shown in green, right beside the restaurant entrance.
            </p>
            <div className="mt-8 sm:mt-10 bg-white rounded-3xl p-4 sm:p-10 lg:p-14">
              {/* On phones the plan is cropped to the end of the building with the room in it */}
              <div className="relative aspect-square sm:aspect-[2114/993]">
                <Image
                  src="/images/img-6.webp"
                  alt="Floor plan of Opa with the private room highlighted at the right-hand end, next to the restaurant entrance"
                  fill
                  sizes="(min-width: 1280px) 1100px, (min-width: 640px) 90vw, 200vw"
                  className="object-cover object-right"
                />
              </div>
            </div>
            <Link
              href={ENQUIRY_FORM}
              className="mt-8 sm:mt-10 inline-flex items-center bg-charcoal hover:bg-black text-white font-semibold text-[15px] min-h-[48px] px-7 rounded-full transition-colors"
            >
              Enquire about the room
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
