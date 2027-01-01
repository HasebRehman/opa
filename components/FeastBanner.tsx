import Image from 'next/image';
import Link from 'next/link';

interface FeastBannerProps {
  onOpenBooking: () => void;
}

export default function FeastBanner({ onOpenBooking }: FeastBannerProps) {
  return (
    <section id="feast" className="bg-mint text-charcoal scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[560px]">
          <Image
            src="/images/greek-feast.webp"
            alt="A table covered in Greek sharing plates, salad, pita and lamb"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 sm:px-8 lg:px-14 xl:px-20 py-14 sm:py-20 flex flex-col justify-center">
          <div className="w-full max-w-[600px]">
            <h2 className="text-[2.75rem] sm:text-6xl font-serif leading-[1.05] text-balance">
              First In Greek Feast Banquet
            </h2>
            <p className="mt-6 flex items-center gap-4">
              <span className="text-6xl sm:text-7xl font-serif leading-none">$64</span>
              <span className="text-base sm:text-lg font-medium leading-snug">
                per person
                <br />2 to 12 people
              </span>
            </p>
            <p className="mt-7 text-lg sm:text-[1.4rem] font-medium leading-normal max-w-xl text-pretty">
              Taramasalata, pita bread, kalamari, 12-hour lamb shoulder, Greek salad, lemon patatas
              and bougatsa.
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty">
              Seven dishes for the whole table to share.
              <br />
              Available 7 days, 11am to 6pm.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="bg-charcoal hover:bg-black text-white font-semibold text-[15px] min-h-[48px] px-5 sm:px-7 rounded-full transition-colors cursor-pointer"
              >
                Book the feast
              </button>
              <Link
                href="/greek-feast"
                className="inline-flex items-center bg-white hover:bg-coral-light text-charcoal font-semibold text-[15px] min-h-[48px] px-5 sm:px-7 rounded-full transition-colors"
              >
                What&apos;s included
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
