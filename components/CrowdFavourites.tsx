import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const FAVOURITES = [
  { name: 'Lamb Shoulder', desc: 'Slow roasted for 12 hours, lemon oregano potatoes', price: '$58', image: '/images/lamb-shoulder.jpg', href: '/menu#mains' },
  { name: 'Ocean Trout', desc: 'Pan-seared fillet, sea asparagus, lemon caper oil', price: '$46', image: '/images/ocean-trout.jpg', href: '/menu#mains' },
  { name: 'Saganaki', desc: 'Pan-fried kefalotyri, thyme honey, toasted sesame', price: '$22', image: '/images/saganaki.jpg', href: '/menu#mezze' },
  { name: 'Keftedes', desc: 'Beef and pork meatballs, tomato sugo, feta cream', price: '$22', image: '/images/keftedes.jpg', href: '/menu#mezze' },
];

export default function CrowdFavourites() {
  return (
    <section id="favourites" className="bg-white py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-[1fr_auto] sm:items-center gap-x-6 mb-8 sm:mb-14">
          <h2 className="text-[2.75rem] sm:text-6xl font-serif leading-[1.05] text-charcoal">
            Crowd favourites
          </h2>
          <p className="mt-3 text-lg text-gray sm:row-start-2">
            The plates our tables keep coming back for.
          </p>
          <Link
            href="/menu"
            className="group justify-self-start mt-2 sm:mt-0 sm:row-start-1 sm:row-span-2 sm:col-start-2 inline-flex items-center gap-2 min-h-[44px] text-charcoal hover:text-[#1c6b5e] font-semibold text-[15px] transition-colors"
          >
            See the full menu
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
          {FAVOURITES.map((item) => (
            <Link key={item.name} href={item.href} className="group block">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_12px_32px_-12px_rgba(11,26,40,0.35)] group-hover:shadow-[0_24px_48px_-16px_rgba(11,26,40,0.5)] transition-shadow duration-500">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover group-hover:scale-[1.06] transition-transform duration-700"
                />
              </div>
              <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-3 gap-y-1 font-serif leading-tight">
                <h3 className="text-[1.35rem] sm:text-2xl text-charcoal group-hover:text-[#1c6b5e] transition-colors">
                  {item.name}
                </h3>
                <span className="text-xl sm:text-2xl text-[#1c6b5e]">{item.price}</span>
              </div>
              <p className="mt-2 text-[15px] sm:text-base text-gray leading-relaxed text-pretty">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
