'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import TabBar from '@/components/TabBar';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'events', label: 'Events' },
] as const;

type TabId = (typeof TABS)[number]['id'];

interface Photo {
  src: string;
  alt: string;
  category: Exclude<TabId, 'all'>;
  width: number;
  height: number;
}

const PHOTOS: Photo[] = [
  { src: '/images/gallery/img-10.webp', alt: 'Lamps and palms along the terrace at night', category: 'restaurant', width: 1366, height: 2048 },
  { src: '/images/gallery/img-9.webp', alt: 'Coffee poured over ice cream, with the Story Bridge behind', category: 'food', width: 2500, height: 3750 },
  { src: '/images/gallery/img-18.webp', alt: 'Bartenders mixing drinks behind the marble bar', category: 'drinks', width: 1365, height: 2048 },
  { src: '/images/img-1.webp', alt: 'A crowd celebrating under the lit Opa sign', category: 'events', width: 2500, height: 2000 },
  { src: '/images/img-3.webp', alt: 'A plate of keftedes with chips, salad and pita', category: 'food', width: 1057, height: 1488 },
  { src: '/images/gallery/img-1.webp', alt: 'The Opa sign above the terrace', category: 'restaurant', width: 2500, height: 2000 },
  { src: '/images/gallery/img-13.webp', alt: 'Tables set in the private room', category: 'events', width: 2048, height: 1365 },
  { src: '/images/gallery/img-17.webp', alt: 'A waiter presenting a bottle of wine', category: 'drinks', width: 1365, height: 2048 },
  { src: '/images/saganaki.jpg', alt: 'Saganaki in a cast iron pan', category: 'food', width: 1024, height: 1024 },
  { src: '/images/img-11.webp', alt: 'White booths under hanging greenery', category: 'restaurant', width: 2000, height: 3000 },
  { src: '/images/gallery/img-20.webp', alt: 'Dinner served on the terrace at night', category: 'restaurant', width: 2048, height: 1366 },
  { src: '/images/img-4.webp', alt: 'Pulling a souvlaki skewer over pita and chips', category: 'food', width: 1365, height: 2048 },
  { src: '/images/gallery/img-4.webp', alt: 'Bottles of spirits on the bar shelf', category: 'drinks', width: 2048, height: 1366 },
  { src: '/images/gallery/img-19.webp', alt: 'A terrace table among the plants', category: 'restaurant', width: 1365, height: 2048 },
  { src: '/images/img-2.webp', alt: 'A table of Greek sharing plates', category: 'food', width: 1440, height: 960 },
  { src: '/images/gallery/img-11.webp', alt: 'The long table in the private room', category: 'events', width: 1365, height: 2048 },
  { src: '/images/hero-cocktail.jpg', alt: 'A cocktail in the garden', category: 'drinks', width: 1376, height: 768 },
  { src: '/images/gallery/img-6.webp', alt: 'Guests dining in the main room at night', category: 'restaurant', width: 2048, height: 1366 },
  { src: '/images/keftedes.jpg', alt: 'Keftedes with tzatziki, salad and pita', category: 'food', width: 1024, height: 1024 },
  { src: '/images/gallery/img-12.webp', alt: 'A waiter taking an order on the terrace', category: 'restaurant', width: 1365, height: 2048 },
  { src: '/images/gallery/img-2.webp', alt: 'The Story Bridge', category: 'restaurant', width: 2500, height: 1667 },
  { src: '/images/gallery/img-7.webp', alt: 'Red wines on a wooden shelf', category: 'drinks', width: 1366, height: 2048 },
  { src: '/images/lamb-shoulder.jpg', alt: 'Slow roasted lamb shoulder with potatoes', category: 'food', width: 1024, height: 1024 },
  { src: '/images/gallery/img-16.webp', alt: 'A quiet corner under the white arches', category: 'restaurant', width: 1365, height: 2048 },
  { src: '/images/img-5.webp', alt: 'The private room set for lunch beside the river', category: 'events', width: 2500, height: 1667 },
  { src: '/images/gallery/img-3.webp', alt: 'The menu board at the entrance', category: 'restaurant', width: 2500, height: 3750 },
  { src: '/images/ocean-trout.jpg', alt: 'Crispy skin ocean trout', category: 'food', width: 1024, height: 1024 },
  { src: '/images/img-7.webp', alt: 'Sparkling wine poured for a toast', category: 'drinks', width: 2400, height: 3000 },
  { src: '/images/gallery/img-15.webp', alt: 'Tables beside the open terrace', category: 'restaurant', width: 1365, height: 2048 },
  { src: '/images/gallery/img-14.webp', alt: 'A place setting on a stone table', category: 'restaurant', width: 1365, height: 2048 },
  { src: '/images/gallery/img-5.webp', alt: 'The terrace on Eagle Street at night', category: 'restaurant', width: 2048, height: 1366 },
  { src: '/images/img-12.webp', alt: 'A waiter crossing the dining room', category: 'restaurant', width: 2000, height: 3000 },
  { src: '/images/gallery/img-8.webp', alt: 'A long terrace table among the greenery', category: 'restaurant', width: 1365, height: 2048 },
];

interface PhotoViewerProps {
  photos: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

function PhotoViewer({ photos, index, onChange, onClose }: PhotoViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef(0);
  const photo = photos[index];
  const move = (delta: 1 | -1) => onChange((index + delta + photos.length) % photos.length);

  // showModal keeps focus inside and closes on Escape. React removes the dialog before the browser
  // can hand focus back, so that part is done here.
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog?.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog?.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  const controlClass =
    'absolute z-10 w-12 h-12 flex items-center justify-center text-white hover:text-mint transition-colors cursor-pointer';

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const distance = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
      }}
      className="fixed inset-0 w-full h-dvh max-w-none max-h-none m-0 p-0 bg-[#0b1a28] text-white outline-none overflow-hidden"
    >
      {/* The same photo, blurred, fills the space around it */}
      <div key={`backdrop-${photo.src}`} aria-hidden="true" className="absolute inset-0 animate-fade-in">
        <Image src={photo.src} alt="" fill sizes="160px" className="object-cover scale-125 blur-3xl" />
        <div className="absolute inset-0 bg-[#0b1a28]/65" />
      </div>

      {/* A click anywhere outside the photo closes the viewer */}
      <div
        onClick={onClose}
        className="relative h-full flex flex-col items-center justify-center gap-4 sm:gap-5 px-4 pt-16 pb-6 sm:px-20 sm:py-6"
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 640px) 85vw, 100vw"
          onClick={(e) => e.stopPropagation()}
          style={{
            aspectRatio: `${photo.width} / ${photo.height}`,
            width: `min(100%, calc((100dvh - var(--viewer-space)) * ${photo.width / photo.height}))`,
          }}
          className="animate-fade-in h-auto rounded-2xl sm:rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] [--viewer-space:11rem] sm:[--viewer-space:7rem]"
        />
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full sm:w-auto min-h-12 sm:min-h-0 flex items-center justify-center px-14 sm:px-0"
        >
          <p aria-live="polite" className="text-center text-xl sm:text-2xl font-serif leading-tight text-balance">
            {photo.alt}
          </p>
        </div>
      </div>

      <button type="button" onClick={onClose} aria-label="Close" className={`${controlClass} top-2 right-2 sm:top-4 sm:right-4`}>
        <X className="w-7 h-7" />
      </button>
      {/* On wide screens the arrows stay near the photo instead of the screen edges */}
      <button
        type="button"
        onClick={() => move(-1)}
        aria-label="Previous photo"
        className={`${controlClass} left-2 bottom-6 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-[max(1rem,calc(50%-44rem))]`}
      >
        <ChevronLeft className="w-9 h-9" />
      </button>
      <button
        type="button"
        onClick={() => move(1)}
        aria-label="Next photo"
        className={`${controlClass} right-2 bottom-6 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-[max(1rem,calc(50%-44rem))]`}
      >
        <ChevronRight className="w-9 h-9" />
      </button>
    </dialog>
  );
}

export default function GalleryPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [tab, setTab] = useState<TabId>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const photos = tab === 'all' ? PHOTOS : PHOTOS.filter((photo) => photo.category === tab);

  return (
    <>
      <Header darkText={true} onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <section aria-label="Photos" className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24">
          <h1 className="mb-7 sm:mb-9 text-center text-[2.75rem] sm:text-6xl font-serif leading-[1.05]">Gallery</h1>
          <TabBar tabs={TABS} activeId={tab} onSelect={setTab} />

          <div key={tab} className="animate-fade-in-up mt-8 sm:mt-12 columns-2 lg:columns-3 gap-3 sm:gap-5">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group block w-full mb-3 sm:mb-5 break-inside-avoid rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1c6b5e]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 50vw"
                  className="w-full h-auto motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>
      </main>

      {openIndex !== null && (
        <PhotoViewer photos={photos} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
