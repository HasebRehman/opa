import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="bg-coral-light text-charcoal overflow-hidden scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <h2 className="text-[2.75rem] sm:text-6xl lg:text-[4.25rem] font-serif leading-[1.05] text-balance">
            Brisbane&apos;s best Greek restaurant
          </h2>
          <p className="mt-6 sm:mt-7 text-xl sm:text-[1.4rem] leading-normal font-medium max-w-xl">
            Shouted with passion at Greek celebrations, Opa is an expression of joy, often paired
            with dancing, laughter and the occasional smashed plate.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-charcoal/85 max-w-xl">
            At Opa, we invite you to celebrate with us, whether it&apos;s a special occasion or
            simply the end of the day.{' '}
            <em className="font-serif text-[1.15em] text-[#1c6b5e] whitespace-nowrap">
              Just go easy on the crockery.
            </em>
          </p>
          <div className="mt-8 sm:mt-9 flex flex-wrap gap-3">
            <Link
              href="/gallery"
              className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-charcoal hover:bg-black text-white font-semibold text-base min-h-[52px] px-7 rounded-full transition-colors"
            >
              Look around the restaurant
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-5 gap-3 sm:gap-5 items-end">
          <div className="col-span-3 relative aspect-[3/4] rounded-t-full overflow-hidden">
            <Image
              src="/images/gallery/img-19.webp"
              alt="Opa's leafy riverside terrace with tables set for lunch"
              fill
              sizes="(min-width: 1024px) 360px, 60vw"
              className="object-cover"
            />
          </div>
          <div className="col-span-2 space-y-3 sm:space-y-5">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery/img-17.webp"
                alt="An Opa waiter presenting a bottle of wine at the table"
                fill
                sizes="(min-width: 1024px) 240px, 40vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery/img-2.webp"
                alt="The Story Bridge in Brisbane"
                fill
                sizes="(min-width: 1024px) 240px, 40vw"
                className="object-cover object-[70%_50%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
