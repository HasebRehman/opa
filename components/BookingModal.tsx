'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { DateField, SelectField, fieldClass, formatDate, labelClass } from './formFields';
import { useLocalToday } from './localDate';
import { PHONE } from './siteInfo';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FieldName = 'guests' | 'date' | 'time' | 'area';

const GUEST_OPTIONS = [
  { value: 1, label: '1 Guest' },
  { value: 2, label: '2 Guests' },
  { value: 3, label: '3 Guests' },
  { value: 4, label: '4 Guests' },
  { value: 5, label: '5 Guests' },
  { value: 6, label: '6 Guests' },
  { value: 7, label: '7 Guests' },
  { value: 8, label: '8 Guests' },
  { value: 10, label: '10 Guests' },
  { value: 12, label: '12 Guests' },
  { value: 15, label: '13+ Guests (Group Function)' },
];

const TIME_OPTIONS = [
  { value: '12:00', label: '12:00 PM (Lunch)' },
  { value: '12:30', label: '12:30 PM (Lunch)' },
  { value: '13:00', label: '1:00 PM (Lunch)' },
  { value: '13:30', label: '1:30 PM (Lunch)' },
  { value: '16:00', label: '4:00 PM (Happy Hour)' },
  { value: '17:00', label: '5:00 PM (Early Dinner)' },
  { value: '17:30', label: '5:30 PM (Sunset)' },
  { value: '18:00', label: '6:00 PM (Dinner)' },
  { value: '18:30', label: '6:30 PM (Dinner)' },
  { value: '19:00', label: '7:00 PM (Peak Dinner)' },
  { value: '19:30', label: '7:30 PM (Peak Dinner)' },
  { value: '20:00', label: '8:00 PM (Late Dinner)' },
  { value: '20:30', label: '8:30 PM (Late Dinner)' },
];

const AREA_OPTIONS = [
  { value: 'Riverside Terrace', label: 'Riverside Terrace (Outdoor)', sub: 'Open-air dining with Story Bridge vistas' },
  { value: 'Main Dining Room', label: 'Main Dining Room (Indoor)', sub: 'Greek island pavilion with hearth views' },
  { value: 'Cocktail Bar Lounge', label: 'Cocktail Bar Lounge', sub: 'Intimate marble bar & lounge seating' },
];

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [guests, setGuests] = useState(2);
  const todayStr = useLocalToday();
  const [pickedDate, setDate] = useState('');
  const date = pickedDate || todayStr;
  const [time, setTime] = useState('19:00');
  const [area, setArea] = useState('Riverside Terrace');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [openField, setOpenField] = useState<FieldName | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const openFieldRef = useRef(openField);
  useEffect(() => {
    onCloseRef.current = onClose;
    openFieldRef.current = openField;
  });

  // While open: lock page scroll, keep Tab inside, Escape closes the dropdown first, then the dialog
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openFieldRef.current) setOpenField(null);
        else onCloseRef.current();
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input, textarea'
      );
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[data-field]')) setOpenField(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
      previousFocus?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const toggle = (field: FieldName) => setOpenField(openField === field ? null : field);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenField(null);
    setStep(2);
  };

  const handleDone = () => {
    setStep(1);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    onClose();
  };

  const summary = [
    ['Name', name],
    ['Date', formatDate(date)],
    ['Time', TIME_OPTIONS.find((t) => t.value === time)?.label ?? time],
    ['Guests', GUEST_OPTIONS.find((g) => g.value === guests)?.label ?? String(guests)],
    ['Seating', area],
  ];

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#0b1a28]/80 backdrop-blur-sm">
      <div
        className="md:min-h-full flex items-center justify-center md:p-6"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          tabIndex={-1}
          // Phones: a full screen with the button always in reach. From md: a card with a photo beside the form.
          className="relative w-full h-dvh md:h-auto md:max-w-4xl bg-white text-charcoal md:rounded-3xl md:shadow-2xl outline-none flex flex-col md:grid md:grid-cols-[5fr_7fr] max-md:animate-sheet-in"
        >
          {/* Title, over a photo from md up */}
          <div className="relative shrink-0 overflow-hidden md:rounded-l-3xl md:bg-[#0b1a28] md:text-white flex flex-col justify-end px-5 sm:px-8 pt-5 pb-3 md:p-8 md:min-h-[560px]">
            <Image
              src="/images/gallery/img-10.webp"
              alt=""
              fill
              sizes="380px"
              className="hidden md:block object-cover"
            />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#0b1a28] via-[#0b1a28]/60 to-[#0b1a28]/20" />
            <div className="relative">
              <h2 id="booking-title" className="text-[2rem] md:text-5xl font-serif leading-[1.1] md:leading-[1.05] pr-12 md:pr-0">
                {step === 1 ? 'Book a table' : 'Booking confirmed'}
              </h2>
              <ul className="hidden md:block mt-6 space-y-3 text-[15px]">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 shrink-0 text-mint" />
                  Riverside Centre, 123 Eagle Street, Brisbane
                </li>
                <li className="flex gap-3">
                  <Clock className="w-5 h-5 shrink-0 text-mint" />
                  Open 7 days, 11:00am until late
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 shrink-0 text-mint" />
                  <a href={PHONE.href} className="hover:text-mint-light transition-colors">
                    {PHONE.label}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-2.5 sm:right-5 md:right-4 z-10 w-11 h-11 flex items-center justify-center hover:text-[#1c6b5e] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {step === 1 ? (
            <form onSubmit={handleSubmit} className="flex-1 min-h-0 flex flex-col md:p-8 md:pt-16">
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain md:overflow-visible px-5 sm:px-8 md:px-0 pt-3 pb-4 md:p-0 grid grid-cols-2 content-start gap-x-3 sm:gap-x-4 gap-y-4">
              <SelectField
                id="booking-guests"
                label="Guests"
                value={guests}
                options={GUEST_OPTIONS}
                open={openField === 'guests'}
                onToggle={() => toggle('guests')}
                onSelect={(value) => {
                  setGuests(value);
                  setOpenField(null);
                }}
                popoverSide="left-0 w-64 max-w-[80vw]"
              />

              <DateField
                id="booking-date"
                label="Date"
                value={date}
                today={todayStr}
                open={openField === 'date'}
                onToggle={() => toggle('date')}
                onSelect={(value) => {
                  setDate(value);
                  setOpenField(null);
                }}
              />

              <SelectField
                id="booking-time"
                label="Time"
                value={time}
                options={TIME_OPTIONS}
                open={openField === 'time'}
                onToggle={() => toggle('time')}
                onSelect={(value) => {
                  setTime(value);
                  setOpenField(null);
                }}
                className="col-span-2 sm:col-span-1"
              />
              <SelectField
                id="booking-area"
                label="Seating area"
                value={area}
                options={AREA_OPTIONS}
                open={openField === 'area'}
                onToggle={() => toggle('area')}
                onSelect={(value) => {
                  setArea(value);
                  setOpenField(null);
                }}
                popoverSide="right-0 w-full sm:w-80"
                className="col-span-2 sm:col-span-1"
              />

              <div className="col-span-2">
                <label htmlFor="booking-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="booking-phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="04xx xxx xxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="booking-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="col-span-2">
                <label htmlFor="booking-notes" className={labelClass}>
                  Special requests <span className="font-normal text-gray">(optional)</span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  placeholder="Allergies, a birthday, a high chair"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={`${fieldClass} py-2.5 resize-none block`}
                />
              </div>
              </div>

              <div className="shrink-0 px-5 sm:px-8 md:px-0 pt-3 pb-5 md:pt-5 md:pb-0">
                <button
                  type="submit"
                  className="w-full bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[52px] rounded-full transition-colors cursor-pointer"
                >
                  Confirm booking
                </button>
              </div>
            </form>
          ) : (
            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 pt-4 pb-5 md:p-8 md:pt-16 flex flex-col md:justify-center">
              <CheckCircle2 className="shrink-0 w-12 h-12 text-[#1c6b5e]" />
              <dl className="mt-4">
                {summary.map(([label, value]) => (
                  <div key={label} className="py-2.5 flex justify-between gap-6 text-base">
                    <dt className="text-gray">{label}</dt>
                    <dd className="font-semibold text-right break-words min-w-0">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[15px] text-gray break-words">
                A confirmation email has been dispatched to <strong className="text-charcoal">{email}</strong>.
              </p>
              <button
                type="button"
                onClick={handleDone}
                className="mt-auto md:mt-6 shrink-0 bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[52px] rounded-full transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
