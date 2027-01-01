'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import { fieldClass, labelClass } from '@/components/formFields';
import { CheckCircle2 } from 'lucide-react';

const EMPTY_FORM = { company: '', name: '', email: '', phone: '', proposal: '' };

const darkButtonClass =
  'bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[50px] px-8 rounded-full transition-colors cursor-pointer';

export default function BusinessOpportunitiesPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const bind = (field: keyof typeof EMPTY_FORM) => ({
    id: `business-${field}`,
    required: true,
    value: form[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [field]: e.target.value }),
  });

  return (
    <>
      <Header darkText={true} onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h1 className="text-[2.75rem] sm:text-6xl font-serif leading-[1.05]">Business opportunities</h1>
            <p className="mt-5 max-w-xl text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">
              Partnerships, leasing, corporate sponsorship and hospitality growth with Opa Bar + Mezze and the
              Tassis Group.
            </p>
            <div className="relative mt-8 aspect-[3/2] rounded-3xl overflow-hidden">
              <Image
                src="/images/gallery/img-1.webp"
                alt="The Opa sign above the terrace"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                preload
                className="object-cover"
              />
            </div>
          </div>

          {/* On wide screens the message box grows, so the button ends level with the photo */}
          <section aria-labelledby="form-title" className="flex flex-col">
            {submitted ? (
              <div role="status">
                <CheckCircle2 className="w-12 h-12 text-[#1c6b5e]" />
                <h2 id="form-title" className="mt-4 text-3xl sm:text-4xl font-serif leading-tight">
                  Enquiry sent
                </h2>
                <p className="mt-3 max-w-lg text-base sm:text-lg leading-relaxed">
                  Thank you for reaching out. Our executive team will review your proposal and respond promptly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(EMPTY_FORM);
                    setSubmitted(false);
                  }}
                  className={`${darkButtonClass} mt-7`}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <>
                <h2 id="form-title" className="text-3xl sm:text-4xl font-serif leading-tight">
                  Tell us your idea
                </h2>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-pretty">
                  For vendor partnerships, supplier proposals and strategic real estate opportunities.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-7 grow grid grid-cols-1 sm:grid-cols-2 lg:grid-rows-[auto_auto_1fr_auto] gap-x-4 gap-y-5"
                >
                  <div>
                    <label htmlFor="business-company" className={labelClass}>
                      Company
                    </label>
                    <input {...bind('company')} type="text" autoComplete="organization" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="business-name" className={labelClass}>
                      Your name
                    </label>
                    <input {...bind('name')} type="text" autoComplete="name" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="business-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      {...bind('email')}
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="business-phone" className={labelClass}>
                      Phone
                    </label>
                    <input
                      {...bind('phone')}
                      type="tel"
                      autoComplete="tel"
                      placeholder="04xx xxx xxx"
                      className={fieldClass}
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col">
                    <label htmlFor="business-proposal" className={labelClass}>
                      Your proposal
                    </label>
                    <textarea {...bind('proposal')} rows={6} className={`${fieldClass} py-3 resize-none block grow`} />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className={`${darkButtonClass} block w-full sm:w-auto`}>
                      Send enquiry
                    </button>
                  </div>
                </form>
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
