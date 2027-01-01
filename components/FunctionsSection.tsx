import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const SPACES = [
  {
    name: 'Private room',
    guests: '15 to 30 guests',
    image: '/images/gallery/img-13.webp',
    alt: 'Long table set in the bright private dining room',
    href: '/private-room',
    position: 'object-center',
  },
  {
    name: 'Bar area',
    guests: '40 to 65 guests',
    image: '/images/gallery/img-18.webp',
    alt: 'Bartenders mixing drinks behind the marble bar',
    href: '/functions',
    position: 'object-center',
  },
  {
    name: 'Full restaurant',
    guests: '150 to 160 guests',
    image: '/images/img-1.webp',
    alt: 'A crowd celebrating under the lit Opa sign at night',
    href: '/functions',
    position: 'object-center',
  },
];

export default function FunctionsSection() {
  return (
    <section id="functions" className="bg-[#0b1a28] text-white py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-16 items-end mb-10 sm:mb-14">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-[1.08] text-balance">
            Celebrate your next event by the river
          </h2>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            Greek fare and fresh air in a relaxed riverside setting. We cater for corporate
            lunches, birthdays, engagement parties and private buyouts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {SPACES.map((space) => (
            <Link
              key={space.name}
              href={space.href}
              className="group relative block overflow-hidden rounded-2xl aspect-[4/3] md:aspect-[3/4]"
            >
              <Image
                src={space.image}
                alt={space.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className={`object-cover ${space.position} group-hover:scale-105 transition-transform duration-700`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a28] via-[#0b1a28]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-serif">{space.name}</h3>
                  <p className="text-base text-mint-light mt-1">{space.guests}</p>
                </div>
                <span className="w-11 h-11 shrink-0 rounded-full bg-mint text-charcoal flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
