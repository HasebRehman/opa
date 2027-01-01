'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import PageHero, { heroActionClass } from '@/components/PageHero';
import { DateField, SelectField, fieldClass, labelClass } from '@/components/formFields';
import { useLocalToday } from '@/components/localDate';
import { PHONE } from '@/components/siteInfo';
import { CheckCircle2, Phone } from 'lucide-react';

const TIME_OPTIONS = [
  '11:30 AM', '12:30 PM', '2:00 PM', '4:00 PM', '5:30 PM', '7:00 PM', '8:30 PM',
].map((time) => ({ value: time, label: time }));

const GUEST_OPTIONS = [
  { value: '15-30 guests', label: '15 to 30 guests', sub: 'Private room' },
  { value: '40-65 guests', label: '40 to 65 guests', sub: 'Bar area' },
  { value: '150-160 guests', label: '150 to 160 guests', sub: 'Full restaurant' },
  { value: 'Bespoke Group', label: 'Another group size' },
];

const SPACES = [
  {
    name: 'Private room',
    guests: '15 to 30 guests',
    guestValue: '15-30 guests',
    text: 'Dine with views of the Story Bridge and Brisbane River, in a room set apart from the main restaurant.',
    image: '/images/gallery/img-13.webp',
    alt: 'Long tables set in the bright private room',
    plan: '/images/img-8.webp',
    planAlt: 'Floor plan with the private room highlighted, beside the restaurant entrance',
  },
  {
    name: 'Bar area',
    guests: '40 to 65 guests',
    guestValue: '40-65 guests',
    text: 'Take over the bar end of the restaurant, with curved booths inside and more seating outside.',
    image: '/images/gallery/img-18.webp',
    alt: 'Bartenders mixing drinks behind the marble bar',
    plan: '/images/img-9.webp',
    planAlt: 'Floor plan with the indoor and outdoor bar areas highlighted',
  },
  {
    name: 'Full restaurant',
    guests: '150 to 160 guests',
    guestValue: '150-160 guests',
    text: 'Have the whole venue to yourselves. Guests sit in groups at our booths and tables, and other furniture layouts are available on request.',
    image: '/images/gallery/img-6.webp',
    alt: 'Guests dining across the main restaurant at night',
    plan: '/images/img-10.webp',
    planAlt: 'Floor plan with the whole restaurant highlighted',
  },
];

const EMPTY_CONTACT = { firstName: '', lastName: '', phone: '', email: '', budget: '', notes: '' };

type FieldName = 'date' | 'time' | 'guests';

export default function FunctionsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [contact, setContact] = useState(EMPTY_CONTACT);
  const todayStr = useLocalToday();
  const [pickedDate, setDate] = useState('');
  const [time, setTime] = useState('12:30 PM');
  const [guests, setGuests] = useState('15-30 guests');
  const [openField, setOpenField] = useState<FieldName | null>(null);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[data-field]')) setOpenField(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenField(null);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const toggle = (field: FieldName) => setOpenField(openField === field ? null : field);

  const bind = (name: keyof typeof EMPTY_CONTACT) => ({
    id: `function-${name}`,
    value: contact[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setContact({ ...contact, [name]: e.target.value }),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenField(null);
    setSubmitted(true);
  };

  return (
    <>
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <PageHero
          image="/images/img-1.webp"
          alt="A crowd celebrating under the lit Opa sign at night"
          title="Functions"
          text="Celebrate your next event in style, with Greek food and fresh air by the river."
          action={
            <a href="#enquiry-form" className={heroActionClass}>
              Enquire now
            </a>
          }
        />

        <section
          id="function-spaces"
          aria-labelledby="spaces-title"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 scroll-mt-16"
        >
          <div className="max-w-2xl">
            <h2 id="spaces-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
              Choose your space
            </h2>
            <p className="mt-5 text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">
              Every space comes with a choice of banquet menu, beverage package, bottle service or bar tab.
              Minimum spend applies.
            </p>
          </div>

          <div className="mt-12 sm:mt-16 space-y-16 sm:space-y-24">
            {SPACES.map((space, i) => (
              <article key={space.name} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
                <div
                  className={`relative aspect-[4/3] lg:aspect-auto lg:h-[34rem] rounded-3xl overflow-hidden ${
                    i % 2 ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[2rem] sm:text-[2.5rem] font-serif leading-tight">{space.name}</h3>
                  <p className="mt-1 text-lg sm:text-xl font-semibold text-[#1c6b5e]">{space.guests}</p>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty">{space.text}</p>
                  <Image
                    src={space.plan}
                    alt={space.planAlt}
                    width={2114}
                    height={993}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="mt-7 w-full h-auto"
                  />
                  <a
                    href="#enquiry-form"
                    onClick={() => setGuests(space.guestValue)}
                    aria-label={`Enquire about the ${space.name.toLowerCase()}`}
                    className="mt-7 inline-flex items-center bg-charcoal hover:bg-black text-white font-semibold text-[15px] min-h-[48px] px-6 rounded-full transition-colors"
                  >
                    Enquire
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="enquiry-form" aria-labelledby="enquiry-title" className="bg-coral-light scroll-mt-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-20 items-start">
            <div>
              <h2 id="enquiry-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
                Tell us about your event
              </h2>
              <p className="mt-5 text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">
                A big group, a special occasion or a casual get-together, we&apos;ll make it one to remember.
              </p>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty">
                Our events team looks after every detail, from custom banquet menus to audiovisual technology and
                beverage pairing.
              </p>
              <a
                href={PHONE.href}
                className="mt-7 inline-flex items-center gap-3 min-h-[44px] text-xl sm:text-2xl font-serif hover:text-[#1c6b5e] transition-colors"
              >
                <Phone className="w-6 h-6 text-[#1c6b5e]" strokeWidth={1.75} />
                {PHONE.label}
              </a>
            </div>

            {submitted ? (
              <div role="status">
                <CheckCircle2 className="w-12 h-12 text-[#1c6b5e]" />
                <h3 className="mt-4 text-3xl sm:text-4xl font-serif leading-tight">Enquiry received</h3>
                <p className="mt-3 text-base sm:text-lg leading-relaxed max-w-lg">
                  Thank you for reaching out. Our functions manager will contact you within one business day to
                  confirm your event details.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContact(EMPTY_CONTACT);
                    setSubmitted(false);
                  }}
                  className="mt-7 bg-charcoal hover:bg-black text-white font-semibold text-[15px] min-h-[48px] px-6 rounded-full transition-colors cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-6 gap-x-4 gap-y-5">
                <div className="sm:col-span-3">
                  <label htmlFor="function-firstName" className={labelClass}>
                    First name
                  </label>
                  <input {...bind('firstName')} type="text" required autoComplete="given-name" className={fieldClass} />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="function-lastName" className={labelClass}>
                    Last name
                  </label>
                  <input {...bind('lastName')} type="text" required autoComplete="family-name" className={fieldClass} />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="function-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    {...bind('phone')}
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="04xx xxx xxx"
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="function-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    {...bind('email')}
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    className={fieldClass}
                  />
                </div>

                <DateField
                  id="function-date"
                  label="Date"
                  value={pickedDate || todayStr}
                  today={todayStr}
                  open={openField === 'date'}
                  onToggle={() => toggle('date')}
                  onSelect={(value) => {
                    setDate(value);
                    setOpenField(null);
                  }}
                  popoverSide="left-0"
                  className="sm:col-span-2"
                />
                <SelectField
                  id="function-time"
                  label="Time"
                  value={time}
                  options={TIME_OPTIONS}
                  open={openField === 'time'}
                  onToggle={() => toggle('time')}
                  onSelect={(value) => {
                    setTime(value);
                    setOpenField(null);
                  }}
                  className="sm:col-span-2"
                />
                <SelectField
                  id="function-guests"
                  label="Guests"
                  value={guests}
                  options={GUEST_OPTIONS}
                  open={openField === 'guests'}
                  onToggle={() => toggle('guests')}
                  onSelect={(value) => {
                    setGuests(value);
                    setOpenField(null);
                  }}
                  popoverSide="right-0 w-full sm:w-64"
                  className="sm:col-span-2"
                />

                <div className="sm:col-span-6">
                  <label htmlFor="function-budget" className={labelClass}>
                    Approximate budget <span className="font-normal">(optional)</span>
                  </label>
                  <input {...bind('budget')} type="text" placeholder="$2,000" className={fieldClass} />
                </div>
                <div className="sm:col-span-6">
                  <label htmlFor="function-notes" className={labelClass}>
                    Anything else? <span className="font-normal">(optional)</span>
                  </label>
                  <textarea
                    {...bind('notes')}
                    rows={4}
                    placeholder="The occasion, dietary needs, or how you'd like the room set"
                    className={`${fieldClass} py-3 resize-none block`}
                  />
                </div>

                <div className="sm:col-span-6">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[50px] px-8 rounded-full transition-colors cursor-pointer"
                  >
                    Send enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
