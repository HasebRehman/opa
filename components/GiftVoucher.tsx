'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Header from './Header';
import Footer from './Footer';
import BookingModal from './BookingModal';
import { fieldClass, labelClass } from './formFields';
import { CheckCircle2, ChevronLeft, Minus, Plus } from 'lucide-react';

const CARD_VALUES = [50, 100, 150, 200, 250, 300, 400, 500];
const EMPTY_DETAILS = { recipientName: '', recipientEmail: '', senderName: '', message: '' };

const darkButtonClass =
  'bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[50px] px-8 rounded-full transition-colors cursor-pointer';

const money = (amount: number) => `$${amount.toLocaleString('en-AU')}`;

interface GiftVoucherProps {
  title: string;
  intro: string;
  /** Used in sentences, such as "Your {name} gift voucher". */
  name: string;
  /** Background of the card preview. */
  cardClassName: string;
  /** Logo or name at the top of the card preview. */
  cardBrand: React.ReactNode;
  cardNote: string;
  description: string;
  messagePlaceholder: string;
  terms: string[];
}

/** The whole voucher page. Both voucher pages use it with their own card and wording. */
export default function GiftVoucher({
  title,
  intro,
  name,
  cardClassName,
  cardBrand,
  cardNote,
  description,
  messagePlaceholder,
  terms,
}: GiftVoucherProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [value, setValue] = useState(50);
  const [quantity, setQuantity] = useState(1);
  const [step, setStep] = useState<'selection' | 'details' | 'success'>('selection');
  const [details, setDetails] = useState(EMPTY_DETAILS);

  const termsRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);

  // Each step replaces the last one, so bring its heading into view and tell screen readers
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  const total = money(value * quantity);

  const bind = (field: keyof typeof EMPTY_DETAILS) => ({
    id: `voucher-${field}`,
    value: details[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDetails({ ...details, [field]: e.target.value }),
  });

  const headingProps = {
    ref: headingRef,
    tabIndex: -1,
    className: 'text-3xl sm:text-4xl font-serif leading-tight outline-none scroll-mt-28',
  };

  return (
    <>
      <Header darkText={true} onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24">
          <h1 className="text-[2.75rem] sm:text-6xl font-serif leading-[1.05]">{title}</h1>
          <p className="mt-3 text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">{intro}</p>

          <section
            id="buy"
            aria-label="Buy a gift card"
            className="mt-9 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
          >
            <div className="lg:sticky lg:top-28">
              {/* Card preview, filled in as the buyer chooses */}
              <div
                className={`w-full max-w-xl aspect-[1.586] rounded-3xl p-6 sm:p-9 flex flex-col justify-between shadow-[0_30px_60px_-25px_rgba(11,26,40,0.5)] ${cardClassName}`}
              >
                <div className="flex items-start justify-between gap-4">
                  {cardBrand}
                  <span className="text-base sm:text-lg font-semibold whitespace-nowrap">Gift card</span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0 text-sm sm:text-base">
                    {details.recipientName && (
                      <p className="font-semibold truncate">For {details.recipientName}</p>
                    )}
                    <p>{cardNote}</p>
                  </div>
                  <p className="text-5xl sm:text-7xl font-serif leading-none">{money(value)}</p>
                </div>
              </div>

              <p className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-pretty">{description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 text-base">
                <button
                  type="button"
                  onClick={() => termsRef.current?.showModal()}
                  className="min-h-[44px] font-semibold hover:text-[#1c6b5e] transition-colors cursor-pointer"
                >
                  Terms and conditions
                </button>
                <span className="text-gray">Powered by NowBookIt</span>
              </div>
            </div>

            {step === 'selection' && (
              <div>
                <h2 {...headingProps}>Choose an amount</h2>

                <div role="group" aria-label="Card value" className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
                  {CARD_VALUES.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      aria-pressed={value === amount}
                      onClick={() => setValue(amount)}
                      className={`min-h-[52px] rounded-full text-base sm:text-lg font-semibold transition-colors cursor-pointer ${
                        value === amount ? 'bg-charcoal text-white' : 'bg-coral-light hover:bg-mint'
                      }`}
                    >
                      {money(amount)}
                    </button>
                  ))}
                </div>

                <div className="mt-9 flex items-center justify-between gap-6">
                  <h3 className="text-2xl sm:text-[1.7rem] font-serif leading-tight">How many cards?</h3>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity - 1)}
                      disabled={quantity === 1}
                      aria-label="One card fewer"
                      className="w-11 h-11 flex items-center justify-center hover:text-[#1c6b5e] transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span aria-live="polite" className="min-w-8 text-center text-xl font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      aria-label="One card more"
                      className="w-11 h-11 -mr-3 flex items-center justify-center hover:text-[#1c6b5e] transition-colors cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-6">
                  <h3 className="text-2xl sm:text-[1.7rem] font-serif leading-tight">Total</h3>
                  <p className="text-3xl sm:text-4xl font-serif leading-none text-[#1c6b5e]">
                    {total} <span className="text-base font-sans font-semibold">AUD</span>
                  </p>
                </div>

                <button type="button" onClick={() => setStep('details')} className={`${darkButtonClass} mt-9 w-full`}>
                  Continue
                </button>
              </div>
            )}

            {step === 'details' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep('success');
                }}
              >
                <button
                  type="button"
                  onClick={() => setStep('selection')}
                  className="-ml-1.5 mb-2 inline-flex items-center gap-1 min-h-[44px] text-base font-semibold hover:text-[#1c6b5e] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Change amount
                </button>
                <h2 {...headingProps}>Who is it for?</h2>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
                  <div>
                    <label htmlFor="voucher-recipientName" className={labelClass}>
                      Their name
                    </label>
                    <input {...bind('recipientName')} type="text" required autoComplete="off" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="voucher-recipientEmail" className={labelClass}>
                      Their email
                    </label>
                    <input
                      {...bind('recipientEmail')}
                      type="email"
                      required
                      autoComplete="off"
                      placeholder="friend@email.com"
                      className={fieldClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="voucher-senderName" className={labelClass}>
                      Your name
                    </label>
                    <input {...bind('senderName')} type="text" required autoComplete="name" className={fieldClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="voucher-message" className={labelClass}>
                      Message <span className="font-normal text-gray">(optional)</span>
                    </label>
                    <textarea
                      {...bind('message')}
                      rows={4}
                      placeholder={messagePlaceholder}
                      className={`${fieldClass} py-3 resize-none block`}
                    />
                  </div>
                </div>

                <button type="submit" className={`${darkButtonClass} mt-7 w-full`}>
                  Complete purchase, {total}
                </button>
              </form>
            )}

            {step === 'success' && (
              <div>
                <CheckCircle2 className="w-12 h-12 mb-4 text-[#1c6b5e]" />
                <h2 {...headingProps}>Gift card ordered</h2>
                <p className="mt-5 text-base sm:text-lg leading-relaxed break-words">
                  Your {name} gift voucher of <strong>{total}</strong> has been processed. A confirmation email has been
                  sent to <strong>{details.recipientEmail}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDetails(EMPTY_DETAILS);
                    setQuantity(1);
                    setStep('selection');
                  }}
                  className={`${darkButtonClass} mt-8`}
                >
                  Buy another
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <dialog
        ref={termsRef}
        aria-labelledby="terms-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2.5rem)] max-w-lg rounded-3xl bg-white text-charcoal backdrop:bg-[#0b1a28]/80"
      >
        <div className="p-6 sm:p-9">
          <h2 id="terms-title" className="text-3xl sm:text-4xl font-serif leading-tight">
            Terms and conditions
          </h2>
          <ul className="mt-5 space-y-3 text-base leading-relaxed">
            {terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
          <button type="button" onClick={() => termsRef.current?.close()} className={`${darkButtonClass} mt-7`}>
            Close
          </button>
        </div>
      </dialog>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}

/** Opa logo in a single dark colour, for light card backgrounds. */
export function DarkOpaLogo() {
  return (
    <Image
      src="/images/logo.webp"
      alt="Opa Bar + Mezze"
      width={1031}
      height={545}
      sizes="160px"
      className="h-14 sm:h-20 w-auto brightness-0 opacity-85"
    />
  );
}
