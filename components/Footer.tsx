import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin, Phone } from 'lucide-react';
import { MAP_URL, PHONE, SocialLinks } from './siteInfo';

const GROUPS = [
  {
    title: 'Dine and gift',
    links: [
      { label: 'Menu', href: '/menu' },
      { label: 'Greek Feast', href: '/greek-feast' },
      { label: 'Lunch specials', href: '/lunch-specials' },
      { label: 'Gift vouchers', href: '/opa-gift-voucher' },
    ],
  },
  {
    title: 'The venue',
    links: [
      { label: 'Our story', href: '/#about' },
      { label: 'Private room', href: '/private-room' },
      { label: 'Functions', href: '/functions' },
      { label: 'Gallery', href: '/gallery' },
    ],
  },
  {
    title: 'Get in touch',
    links: [
      { label: 'Contact us', href: '/contact' },
      { label: 'Careers', href: '/careers' },
      { label: 'Business opportunities', href: '/business-opportunities' },
    ],
  },
];

// Same typeface as the links, set apart by size, weight and full white
const headingClass = 'font-sans text-lg font-semibold leading-tight';
const linkClass = 'min-h-[44px] text-base text-white/75 hover:text-mint transition-colors';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0b1a28] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        {/* Tablets: logo and visit details on top, the three link groups below, on the same columns */}
        <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_auto] xl:grid-cols-[1fr_repeat(4,auto)] gap-x-6 xl:gap-x-14 gap-y-10 md:gap-y-12">
          <div className="col-span-full md:col-span-2 xl:col-span-1">
            <Link href="/" className="inline-block" aria-label="Opa Bar + Mezze, home">
              <Image src="/images/logo-bg.png" alt="" width={309} height={164} className="h-16 w-auto" />
            </Link>
            <p className="mt-5 text-lg leading-relaxed text-white max-w-sm xl:max-w-[19rem] text-pretty">
              Greek food, wine and good company on the Brisbane River, with the Story Bridge in view.
            </p>
            <SocialLinks className="mt-4 -ml-3" />
          </div>

          <nav aria-label="Footer" className="contents">
            {GROUPS.map((group) => (
              <div key={group.title} className="md:max-xl:order-last">
                <h2 className={headingClass}>{group.title}</h2>
                <ul className="mt-2.5">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${linkClass} inline-flex items-center whitespace-nowrap`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="col-span-full md:col-span-1">
            <h2 className={headingClass}>Visit us</h2>
            <div className="mt-2.5 flex flex-col items-start">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
                className={`${linkClass} inline-flex items-center gap-3`}
              >
                <MapPin className="w-5 h-5 shrink-0 text-mint" />
                123 Eagle Street, Brisbane Q 4000
              </a>
              <p className="flex items-center gap-3 min-h-[44px] text-base text-white/75">
                <Clock className="w-5 h-5 shrink-0 text-mint" />
                Open 7 days, 11:00am until late
              </p>
              <a
                href={PHONE.href}
                className={`${linkClass} inline-flex items-center gap-3`}
              >
                <Phone className="w-5 h-5 shrink-0 text-mint" />
                {PHONE.label}
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Small print sits on a deeper navy band */}
      <div className="bg-[#07121c]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-x-8 gap-y-2 text-sm text-white/70">
          <p className="flex flex-wrap items-center gap-x-5">
            <span>
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Opa Bar + Mezze
            </span>
            <Link href="/privacy" className="inline-block py-2 hover:text-mint transition-colors">
              Privacy policy
            </Link>
          </p>
          <p className="text-pretty">
            10% weekend surcharge, 15% on public holidays. Card payments only, no cash.
          </p>
        </div>
      </div>
    </footer>
  );
}
