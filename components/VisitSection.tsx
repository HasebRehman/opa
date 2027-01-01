import Image from 'next/image';
import { MapPin, Phone, Clock } from 'lucide-react';
import { MAP_URL, PHONE } from './siteInfo';

const DETAILS = [
  { icon: MapPin, title: 'Riverside Centre', text: '123 Eagle Street, Brisbane Q 4000' },
  { icon: Clock, title: 'Open 7 days', text: 'All day dining from 11:00am until late' },
  { icon: Phone, title: PHONE.label, text: 'Call us to book or ask a question', href: PHONE.href },
];

interface VisitSectionProps {
  onOpenBooking: () => void;
}

export default function VisitSection({ onOpenBooking }: VisitSectionProps) {
  return (
    <section id="visit" className="bg-coral-light text-charcoal scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 py-14 sm:py-20 flex flex-col justify-center">
          <h2 className="text-[2.75rem] sm:text-6xl font-serif leading-[1.05]">Come and find us</h2>
          <ul className="mt-9 space-y-6">
            {DETAILS.map(({ icon: Icon, title, text, href }) => (
              <li key={title} className="flex items-center gap-4 sm:gap-5">
                <Icon className="w-7 h-7 shrink-0 text-[#1c6b5e]" strokeWidth={1.75} />
                <div>
                  <p className="text-[1.35rem] sm:text-2xl font-serif leading-tight">
                    {href ? (
                      <a href={href} className="hover:text-[#1c6b5e] transition-colors">
                        {title}
                      </a>
                    ) : (
                      title
                    )}
                  </p>
                  <p className="mt-1 text-base sm:text-lg leading-snug">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="bg-charcoal hover:bg-black text-white font-semibold text-[15px] min-h-[48px] px-5 sm:px-7 rounded-full transition-colors cursor-pointer"
            >
              Reserve a table
            </button>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center bg-white hover:bg-mint font-semibold text-[15px] min-h-[48px] px-5 sm:px-7 rounded-full transition-colors"
            >
              Get directions
            </a>
          </div>
        </div>
        <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[640px]">
          <Image
            src="/images/gallery/img-5.webp"
            alt="Opa's terrace on Eagle Street, lit up at night"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
