'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import { PHONE } from '@/components/siteInfo';

const PRIVACY_EMAIL = 'privacy@opabar.com.au';
const linkClass = 'font-semibold text-[#1c6b5e] hover:text-charcoal transition-colors';

const COLLECTED = [
  {
    title: 'Contact details',
    text: 'Your full name, phone number, and email address when making table reservations or function inquiries.',
  },
  {
    title: 'Booking preferences',
    text: 'Special dietary requirements, seating choices, and celebratory occasion details provided during reservation.',
  },
  {
    title: 'Transaction data',
    text: 'Payment card details processed securely through compliant third-party payment gateways for gift vouchers or deposits.',
  },
  {
    title: 'Digital analytics',
    text: 'Non-identifiable IP address, browser type, and page interaction data to optimize website performance.',
  },
];

const USES = [
  'Confirming, managing, and sending automated SMS or email reminders for your table bookings.',
  'Fulfilling orders for digital or physical Opa Gift Vouchers and Tassis Group Gift Certificates.',
  'Responding to function venue hire inquiries, private dining requests, and guest feedback.',
  'Improving our culinary menus, service standards, and digital accessibility experience.',
];

/** Heading on the left, text on the right. Stacked on small screens. */
function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-x-20 gap-y-4">
      <h2 className="text-[1.75rem] sm:text-4xl font-serif leading-tight text-balance">{title}</h2>
      <div className="space-y-5 text-base sm:text-lg leading-relaxed text-pretty lg:pt-1.5">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Header darkText={true} onOpenBooking={() => setBookingOpen(true)} />

      <main className="bg-white text-charcoal">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24">
          <h1 className="text-[2.75rem] sm:text-6xl font-serif leading-[1.05]">Privacy policy</h1>
          <p className="mt-4 text-base sm:text-lg text-gray">
            Opa Bar + Mezze (Tassis Group). Last updated August 2026.
          </p>

          <div className="mt-12 sm:mt-16 space-y-12 sm:space-y-16">
            <PolicySection title="Our commitment to privacy">
              <p>
                At Opa Bar + Mezze (operated by the Tassis Group), we respect your personal information and privacy.
                This Privacy Policy outlines how we collect, handle, protect, and use your personal data when you
                visit our venue, make table reservations, purchase gift vouchers, or interact with our digital
                services.
              </p>
            </PolicySection>

            <PolicySection title="Information we collect">
              <p>
                We collect personal information necessary to deliver seamless hospitality and dining experiences. This
                may include:
              </p>
              <dl className="space-y-4">
                {COLLECTED.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-semibold">{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </PolicySection>

            <PolicySection title="How we use your information">
              <p>Your information is strictly used for the following operational purposes:</p>
              <ul className="list-disc pl-5 space-y-2.5 marker:text-[#1c6b5e]">
                {USES.map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
            </PolicySection>

            <PolicySection title="Data security and third-party sharing">
              <p>
                We implement industry-standard encryption and security protocols. We never sell or rent your personal
                data to third-party marketing companies. Information is shared only with verified service partners
                strictly required for operational delivery (e.g. reservation platforms and payment processors under
                confidentiality agreements).
              </p>
            </PolicySection>

            <PolicySection title="Contact our privacy officer">
              <p>
                If you have questions regarding this Privacy Policy or wish to access or correct your stored
                information, please contact our Guest Services team:
              </p>
              <address className="not-italic">
                <p className="font-semibold">Opa Bar + Mezze Privacy Desk</p>
                <p>Riverside Centre, 123 Eagle Street, Brisbane QLD 4000</p>
                <p>
                  <a href={`mailto:${PRIVACY_EMAIL}`} className={`${linkClass} inline-block py-1.5`}>
                    {PRIVACY_EMAIL}
                  </a>
                </p>
                <p>
                  <a href={PHONE.href} className={`${linkClass} inline-block py-1.5`}>
                    {PHONE.label}
                  </a>
                </p>
              </address>
            </PolicySection>
          </div>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
