import React from 'react';
import Image from 'next/image';

interface PageHeroProps {
  image: string;
  alt: string;
  title: React.ReactNode;
  text: string;
  /** The button or link under the text. Style it with heroActionClass. */
  action?: React.ReactNode;
  /** Extra classes for the photo, such as its focal point. */
  imageClassName?: string;
}

export const heroActionClass =
  'inline-flex items-center bg-mint hover:bg-white text-[#0b1a28] font-semibold text-[15px] px-6 rounded-full transition-colors cursor-pointer min-h-[48px]';

/** Full-width photo with the page title over it, used at the top of inner pages. */
export default function PageHero({ image, alt, title, text, action, imageClassName = '' }: PageHeroProps) {
  return (
    <section className="relative flex items-end min-h-[34rem] sm:min-h-[38rem] pt-32 pb-12 sm:pb-16 bg-[#0b1a28] text-white overflow-hidden">
      <Image src={image} alt={alt} fill sizes="100vw" preload className={`object-cover ${imageClassName}`} />
      {/* Shade only where the text sits, so the photo stays bright */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a28] via-[#0b1a28]/65 to-[#0b1a28]/10 lg:bg-gradient-to-r lg:from-[#0b1a28]/95 lg:via-[#0b1a28]/60 lg:to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl space-y-5">
          <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl font-serif leading-[1.05]">{title}</h1>
          <p className="text-lg sm:text-[1.4rem] font-medium leading-normal text-pretty">{text}</p>
          {action}
        </div>
      </div>
    </section>
  );
}
