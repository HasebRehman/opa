'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TabBarProps<T extends string> {
  tabs: readonly { id: T; label: string }[];
  activeId: T;
  onSelect: (id: T) => void;
}

/** Peach bar of tabs with a dark pill that slides to the active one. */
export default function TabBar<T extends string>({ tabs, activeId, onSelect }: TabBarProps<T>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; right: number } | null>(null);

  // The dark pill is a second, dark copy of the bar clipped to the active tab. Sliding the clip
  // turns each label white exactly where the pill passes over it. The observer fires once when it
  // starts, and again whenever the bar changes size (screen width, font loading).
  useEffect(() => {
    const bar = barRef.current;
    const scroller = scrollerRef.current;
    if (!bar || !scroller) return;
    const observer = new ResizeObserver(() => {
      const tab = bar.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!tab) return;
      setPill({ left: tab.offsetLeft, right: bar.offsetWidth - tab.offsetLeft - tab.offsetWidth });
      // On small screens the bar is wider than the page, so bring the active tab to the middle
      const tabCentre = bar.offsetLeft + tab.offsetLeft + tab.offsetWidth / 2;
      scroller.scrollTo({ left: tabCentre - scroller.clientWidth / 2, behavior: 'smooth' });
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, [activeId]);

  return (
    <div ref={scrollerRef} className="relative overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
      <div ref={barRef} className="relative flex w-max mx-auto gap-1 p-1.5 rounded-full bg-coral-light">
        {tabs.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={activeId === cat.id}
            onClick={() => onSelect(cat.id)}
            className={`px-5 lg:px-7 rounded-full text-[15px] sm:text-base font-semibold cursor-pointer whitespace-nowrap min-h-[46px] ${
              activeId === cat.id && !pill ? 'bg-charcoal text-white' : 'text-charcoal'
            }`}
          >
            {cat.label}
          </button>
        ))}
        {pill && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex gap-1 p-1.5 bg-charcoal text-white pointer-events-none transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{ clipPath: `inset(6px ${pill.right}px 6px ${pill.left}px round 999px)` }}
          >
            {tabs.map((cat) => (
              <span
                key={cat.id}
                className="flex items-center px-5 lg:px-7 text-[15px] sm:text-base font-semibold whitespace-nowrap min-h-[46px]"
              >
                {cat.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
