'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import PageHero, { heroActionClass } from '@/components/PageHero';
import { fieldClass, labelClass } from '@/components/formFields';
import { MAP_URL, SocialLinks } from '@/components/siteInfo';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';

// This page has always listed its own number, different from PHONE in siteInfo
const DETAILS = [
  { icon: Phone, title: '(07) 2111 5155', text: 'Call us to book or ask a question', href: 'tel:0721115155' },
  { icon: MapPin, title: '123 Eagle Street', text: 'Brisbane Q 4000', href: MAP_URL },
  { icon: Clock, title: 'Open 7 days', text: 'From 11:00am until late' },
];

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3540.067406213795!2d153.0287513!3d-27.4690748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b915a05b382d61d%3A0xb35a74e50882e30!2s123%20Eagle%20St%2C%20Brisbane%20City%20QLD%204000!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau';

const EMPTY_FORM = { firstName: '', lastName: '', phone: '', email: '', message: '' };

const textLinkClass = 'font-semibold text-[#1c6b5e] hover:text-charcoal transition-colors cursor-pointer';
const darkButtonClass =
  'bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[50px] px-8 rounded-full transition-colors cursor-pointer';

export default function ContactPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const bind = (name: keyof typeof EMPTY_FORM) => ({
    id: `contact-${name}`,
    required: true,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [name]: e.target.value }),
  });

  return (
    <>
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <PageHero
          image="/images/img-11.webp"
          alt="White booths set for dinner under hanging greenery"
          title="Contact us"
          text="Questions about dining, private bookings or an event? We're here to help."
          action={
            <a href="#message" className={heroActionClass}>
              Send a message
            </a>
          }
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-14 lg:gap-20 items-start">
          <section aria-labelledby="details-title">
            <h2 id="details-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
              Get in touch
            </h2>
            <ul className="mt-9 space-y-6">
              {DETAILS.map(({ icon: Icon, title, text, href }) => (
                <li key={title} className="flex items-center gap-4 sm:gap-5">
                  <Icon className="w-7 h-7 shrink-0 text-[#1c6b5e]" strokeWidth={1.75} />
                  <div>
                    <p className="text-[1.35rem] sm:text-2xl font-serif leading-tight">
                      {href ? (
                        <a
                          href={href}
                          {...(href === MAP_URL && { target: '_blank', rel: 'noreferrer' })}
                          className="hover:text-[#1c6b5e] transition-colors"
                        >
                          {title}
                        </a>
                      ) : (
                        title
                      )}
                    </p>
                    <p className="mt-1 text-base sm:text-lg text-gray leading-snug">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <SocialLinks className="mt-7 -ml-2 [&_a:hover]:text-[#1c6b5e]" />
          </section>

          <section id="message" aria-labelledby="message-title" className="scroll-mt-28">
            <h2 id="message-title" className="text-[2.25rem] sm:text-5xl font-serif leading-[1.05]">
              Send a message
            </h2>

            {submitted ? (
              <div role="status" className="mt-8">
                <CheckCircle2 className="w-12 h-12 text-[#1c6b5e]" />
                <h3 className="mt-4 text-2xl sm:text-[1.7rem] font-serif leading-tight">Message sent</h3>
                <p className="mt-3 max-w-lg text-base sm:text-lg leading-relaxed">
                  Thank you for contacting Opa Bar + Mezze. Our management team will respond to your enquiry within
                  one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(EMPTY_FORM);
                    setSubmitted(false);
                  }}
                  className={`${darkButtonClass} mt-7`}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty">
                  This form is for general enquiries only. You can also{' '}
                  <button type="button" onClick={() => setBookingOpen(true)} className={textLinkClass}>
                    book a table
                  </button>{' '}
                  or{' '}
                  <Link href="/functions" className={textLinkClass}>
                    plan a function
                  </Link>
                  .
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5"
                >
                  <div>
                    <label htmlFor="contact-firstName" className={labelClass}>
                      First name
                    </label>
                    <input {...bind('firstName')} type="text" autoComplete="given-name" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="contact-lastName" className={labelClass}>
                      Last name
                    </label>
                    <input {...bind('lastName')} type="text" autoComplete="family-name" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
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
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      {...bind('email')}
                      type="email"
                      autoComplete="email"
                      placeholder="you@email.com"
                      className={fieldClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className={labelClass}>
                      Message
                    </label>
                    <textarea {...bind('message')} rows={5} className={`${fieldClass} py-3 resize-none block`} />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className={`${darkButtonClass} w-full sm:w-auto`}>
                      Send message
                    </button>
                  </div>
                </form>
              </>
            )}
          </section>
        </div>

        <iframe
          title="Map showing Opa Bar + Mezze at 123 Eagle Street, Brisbane"
          src={MAP_EMBED_URL}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full h-[22rem] sm:h-[30rem] border-0"
        />
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
