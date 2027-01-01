'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import TabBar from './TabBar';
import { Flame, Clock, Star, Check, ChevronRight } from 'lucide-react';

interface MenuSectionProps {
  activeMenuView?: 'restaurant' | 'banquet' | 'lunch';
  onSelectMenuView?: (view: 'restaurant' | 'banquet' | 'lunch') => void;
  onOpenBooking?: () => void;
  showTabs?: boolean;
}

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tag?: string;
}

const MENU_CATEGORIES = [
  { id: 'dips', label: 'Snacks & Dips' },
  { id: 'mezze', label: 'Mezze & Souvlaki' },
  { id: 'mains', label: 'Large Plates' },
  { id: 'banquets', label: 'Banquets' },
  { id: 'desserts', label: 'Desserts' },
];

const CATEGORY_IMAGES: Record<string, { src: string; alt: string }> = {
  dips: { src: '/images/img-3.webp', alt: 'Warm pita, fresh salad and tzatziki on a plate' },
  mezze: { src: '/images/img-4.webp', alt: 'Grilled chicken souvlaki pulled off the skewer' },
  mains: { src: '/images/lamb-shoulder.jpg', alt: 'Slow roasted lamb shoulder with lemon and potatoes' },
  banquets: { src: '/images/greek-feast.webp', alt: 'A table of Greek sharing plates' },
  desserts: { src: '/images/gallery/img-9.webp', alt: 'Dessert finished at the table with the Story Bridge behind' },
};

const ALL_MENU_SECTIONS: { id: string; title: string; subtitle: string; items: MenuItem[] }[] = [
  {
    id: 'dips',
    title: 'Snacks & Dips',
    subtitle: 'Served with warm house-made pita bread & Aegean condiments',
    items: [
      { name: 'Taramasalata', desc: 'Whipped white cod roe, warm garlic-rubbed pita', price: '$16', tag: 'House Favorite' },
      { name: 'Tzatziki', desc: 'Greek strained yoghurt, cucumber, garlic, dill & olive oil', price: '$14' },
      { name: 'Fava', desc: 'Yellow split pea dip, caramelized red onions, capers', price: '$15' },
      { name: 'Melitzanosalata', desc: 'Smoked eggplant dip, roasted garlic, lemon & parsley', price: '$15' },
      { name: 'Warm Pita & Kalamata Olives', desc: 'House marinated olives, oregano garlic rub', price: '$12' },
      { name: 'Dolmades', desc: 'Stuffed vine leaves, herb rice, lemon emulsion, tzatziki', price: '$16' },
    ],
  },
  {
    id: 'mezze',
    title: 'Mezze & Souvlaki',
    subtitle: 'Hellenic sharing plates cooked over wood embers',
    items: [
      { name: 'Saganaki Pan-Fried Cheese', desc: 'Kefalotyri cheese, Greek thyme honey, toasted sesame', price: '$22', tag: 'Popular' },
      { name: 'Keftedes Meatballs', desc: 'Traditional beef & pork meatballs, rich tomato sugo, feta cream', price: '$22' },
      { name: 'Char-Grilled Aegean Octopus', desc: 'Chargrilled octopus, caperberries, oregano, lemon oil', price: '$34', tag: 'Signature' },
      { name: 'Moreton Bay Bug Roll', desc: 'Chilled bug tail, tarama mayo, sea fennel, toasted brioche', price: '$26' },
      { name: 'Spanakopita', desc: 'Spinach, Dodoni feta cheese & herb filled crispy phyllo pie', price: '$18' },
      { name: 'Chicken Souvlaki Skewers', desc: 'Charcoal grilled chicken thrakopsomo, tzatziki, pita', price: '$24' },
      { name: 'Crispy Calamari', desc: 'Lightly fried squid, lemon oregano pepper, garlic aioli', price: '$22' },
    ],
  },
  {
    id: 'mains',
    title: 'Large Plates',
    subtitle: 'Wild Moreton Bay seafood & slow-roasted meats designed for the table',
    items: [
      { name: '12-Hour Slow Roasted Lamb Shoulder', desc: 'Slow roasted lamb shoulder, lemon oregano potatoes & pan juices', price: '$58', tag: 'House Specialty' },
      { name: 'Patagonian Toothfish Fillet', desc: 'Charbroiled wild Toothfish, braised wild greens, caper emulsion', price: '$64' },
      { name: 'Pan-Seared Ocean Trout', desc: 'Fresh trout fillet, sea asparagus, lemon caper olive oil', price: '$46' },
      { name: 'Lobster & Prawn Kritharaki', desc: 'Orzo pasta cooked in seafood bisque with Moreton Bay bugs & king prawns', price: '$54' },
      { name: 'Wood-Fired Whole Snapper', desc: 'Grilled local snapper, ladolemono sauce, choriatiki salad', price: '$52' },
    ],
  },
  {
    id: 'banquets',
    title: 'Sharing Banquets',
    subtitle: 'Multi-course feasts for group dining',
    items: [
      { name: 'The Santorini Riverside Banquet', desc: 'Multi-course dining journey: Taramasalata, Saganaki, Octopus, 12hr Lamb Shoulder & Baklava', price: '$95', tag: 'Per Guest' },
      { name: 'The Olympian Feast Experience', desc: 'Ultimate luxury menu: Moreton Bay Bug Rolls, Toothfish Fillet, Lamb Shoulder & Loukoumades', price: '$135', tag: 'Per Guest' },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    subtitle: 'Sweet Greek dolci & warm donuts',
    items: [
      { name: 'Warm Loukoumades', desc: 'Golden Greek honey donuts, cinnamon, crushed pistachios', price: '$18', tag: 'Favorite' },
      { name: 'Crispy Baklava Sundae', desc: 'Layers of phyllo, spiced walnuts, pistachios & vanilla bean gelato', price: '$19' },
      { name: 'Greek Yoghurt Panna Cotta', desc: 'Strained yoghurt panna cotta, sour cherry compote, honey crumble', price: '$17' },
    ],
  },
];

const LUNCH_ITEMS: MenuItem[] = [
  { name: 'Chicken Souvlaki Roll & Oregano Chips', desc: 'Charcoal grilled chicken, tzatziki, tomato, onions + Greek Draught Beer or Wine', price: '$28', tag: 'Express Lunch' },
  { name: 'Crispy Calamari & Choriatiki Salad', desc: 'Lightly fried squid, side Greek salad, lemon aioli + Mythos Beer or Soft Drink', price: '$26' },
  { name: 'Wild Mushroom & Feta Risotto', desc: 'Sauteed Aegean mushrooms, Dodoni feta, thyme + House Spritz', price: '$29', tag: 'Chef Choice' },
  { name: '2-Course Express Lunch Banquet', desc: 'Choice of dip & warm pita + 12hr Slow Roasted Lamb Shoulder & Lemon Potatoes', price: '$42', tag: 'Best Value' },
];

export function DishList({ items, className = '' }: { items: MenuItem[]; className?: string }) {
  return (
    <ul className={`min-w-0 ${className}`}>
      {items.map((item) => (
        <li key={item.name} className="flex items-center justify-between gap-6 sm:gap-10">
          <div className="min-w-0">
            <h3 className="text-[1.35rem] sm:text-2xl font-serif leading-tight text-charcoal">
              {item.name}
              {item.tag && (
                <span className="ml-3 font-sans text-sm font-semibold text-[#8b6838] whitespace-nowrap">
                  {item.tag}
                </span>
              )}
            </h3>
            <p className="mt-1.5 text-[15px] sm:text-base text-gray leading-relaxed text-pretty">
              {item.desc}
            </p>
          </div>
          <span className="shrink-0 text-[1.35rem] sm:text-2xl font-serif leading-tight text-[#1c6b5e]">
            {item.price}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The whole menu on one page. */
function FullMenu() {
  useEffect(() => {
    // This list renders after the page loads, so the browser misses links such as /menu#mains
    const target = window.location.hash.slice(1);
    const section = MENU_CATEGORIES.some(({ id }) => id === target) && document.getElementById(target);
    if (!section) return;

    // The page changes height as fonts arrive: stay lined up until it settles or the visitor scrolls
    const observer = new ResizeObserver(() => section.scrollIntoView({ behavior: 'instant' }));
    observer.observe(document.body);
    const stop = () => observer.disconnect();
    const timer = window.setTimeout(stop, 2000);
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return () => {
      stop();
      window.clearTimeout(timer);
      inputs.forEach((name) => window.removeEventListener(name, stop));
    };
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24">
      {ALL_MENU_SECTIONS.map((sec) => (
        <React.Fragment key={sec.id}>
          {/* One break of photos halfway down keeps the lists from running together */}
          {sec.id === 'mains' && (
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              {['mezze', 'mains', 'desserts'].map((id) => (
                <div key={id} className="relative aspect-[3/4] sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden">
                  <Image
                    src={CATEGORY_IMAGES[id].src}
                    alt={CATEGORY_IMAGES[id].alt}
                    fill
                    sizes="(min-width: 1280px) 400px, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
          <section
            id={sec.id}
            aria-labelledby={`${sec.id}-title`}
            className="scroll-mt-28"
          >
            <h2
              id={`${sec.id}-title`}
              className="text-center text-[2.25rem] sm:text-5xl font-serif leading-[1.05] text-charcoal"
            >
              {sec.title}
            </h2>
            <DishList
              items={sec.items}
              className="mt-8 sm:mt-12 grid lg:grid-cols-2 items-start gap-x-20 xl:gap-x-28 gap-y-7 sm:gap-y-10"
            />
          </section>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function MenuSection({
  activeMenuView = 'restaurant',
  onSelectMenuView,
  onOpenBooking,
  showTabs = false,
}: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState('dips');
  const currentView = activeMenuView;
  const isFullMenu = currentView === 'restaurant' && !showTabs;

  const currentTabSection = ALL_MENU_SECTIONS.find((sec) => sec.id === activeTab) || ALL_MENU_SECTIONS[0];

  return (
    <section id="menu" className="bg-white scroll-mt-16 py-16 sm:py-24">
      <div className={`${currentView === 'restaurant' ? 'max-w-7xl' : 'max-w-4xl'} mx-auto px-5 sm:px-8`}>
        
        {/* The full menu page already has its title in the photo above */}
        {!isFullMenu && (
          <div className="text-center space-y-4 mb-8 sm:mb-10">
            <h2 className="font-serif text-charcoal font-normal text-[2.75rem] sm:text-6xl leading-[1.05]">
              {currentView === 'banquet'
                ? 'First In Greek Feast Banquet $64'
                : currentView === 'lunch'
                ? 'Lunch Specials'
                : 'Our Menu'}
            </h2>
            <p className="text-gray text-lg max-w-xl mx-auto leading-relaxed text-balance">
              Fresh Moreton Bay seafood, slow-braised meats, and classic Greek recipes designed for sharing.
            </p>
          </div>
        )}

        {/* RESTAURANT MENU VIEW */}
        {isFullMenu && <FullMenu />}
        {currentView === 'restaurant' && showTabs && (
          <div className="animate-fade-in-up">
            <TabBar tabs={MENU_CATEGORIES} activeId={activeTab} onSelect={setActiveTab} />

            {/* On desktop the photo stays in view while the dishes scroll past it */}
            <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              <div className="lg:col-span-5 relative lg:sticky lg:top-28 aspect-[4/3] lg:aspect-auto lg:h-[min(30rem,calc(100svh-9rem))] rounded-3xl overflow-hidden">
                <Image
                  key={activeTab}
                  src={CATEGORY_IMAGES[activeTab].src}
                  alt={CATEGORY_IMAGES[activeTab].alt}
                  fill
                  sizes="(min-width: 1024px) 500px, 100vw"
                  className="object-cover"
                />
              </div>
              <DishList items={currentTabSection.items} className="lg:col-span-7 space-y-6 lg:space-y-12" />
            </div>
          </div>
        )}

        {/* VIEW 2: FIRST IN GREEK FEAST BANQUET $64 SHOWCASE */}
        {currentView === 'banquet' && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="bg-gradient-to-br from-mint/10 via-mint/5 to-white rounded-3xl p-8 sm:p-10 border border-mint/20 shadow-xl space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-mint/20 pb-6">
                <div>
                  <span className="text-xs uppercase font-bold text-[#8b6838] tracking-widest block mb-1">
                    POPULAR SHARING EXPERIENCE
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-serif font-bold text-charcoal">
                    First In Greek Feast Banquet
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Curated multi-course Hellenic sharing feast for table reservations of 2 or more guests.
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="text-3xl sm:text-5xl font-serif font-bold text-[#1c6b5e] block">
                    $64
                  </span>
                  <span className="text-xs font-semibold text-gray-500 uppercase">per guest</span>
                </div>
              </div>

              {/* Courses Included List */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase font-bold text-charcoal tracking-wider flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-[#8b6838] fill-[#8b6838]" />
                  <span>Banquet Menu Courses Included</span>
                </h4>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-charcoal">
                  <li className="flex items-start gap-2 bg-white/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                    <Check className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                    <span><strong>Whipped Taramasalata</strong> — Warm garlic-rubbed pita bread</span>
                  </li>
                  <li className="flex items-start gap-2 bg-white/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                    <Check className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                    <span><strong>Saganaki Pan-Fried Cheese</strong> — Thyme honey & toasted sesame</span>
                  </li>
                  <li className="flex items-start gap-2 bg-white/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                    <Check className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                    <span><strong>12-Hour Slow Roasted Lamb</strong> — Lemon oregano potatoes & pan juices</span>
                  </li>
                  <li className="flex items-start gap-2 bg-white/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                    <Check className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                    <span><strong>Choriatiki Greek Salad</strong> — Tomato, Kalamata olives & Dodoni feta</span>
                  </li>
                  <li className="flex items-start gap-2 bg-white/80 p-3 rounded-xl border border-gray-100 shadow-sm sm:col-span-2">
                    <Check className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                    <span><strong>Golden Loukoumades Donuts</strong> — Warm Greek honey, cinnamon & pistachios</span>
                  </li>
                </ul>
              </div>

              {/* Banquet CTA Button (High Contrast text-charcoal on bg-mint) */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto bg-mint hover:bg-mint-dark text-charcoal font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Flame className="w-4 h-4 text-charcoal" />
                  <span>Reserve $64 Banquet Table</span>
                </button>
                <span className="text-xs text-gray-500 font-medium">Available 7 days lunch & dinner</span>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: LUNCH SPECIALS SHOWCASE */}
        {currentView === 'lunch' && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b6838]/10 text-[#8b6838] text-xs font-bold uppercase tracking-wider border border-[#8b6838]/20">
                <Clock className="w-3.5 h-3.5" />
                <span>Available Daily 11:30 AM – 3:30 PM</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-charcoal">
                Opa Express Lunch Specials
              </h3>
              <p className="text-xs sm:text-sm text-gray-500">
                Quick, fresh Mediterranean lunch specials served with beverage inclusions.
              </p>
            </div>

            {/* Lunch Items Grid */}
            <div className="space-y-0 divide-y divide-gray-100 border-t border-b border-gray-100">
              {LUNCH_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-6 gap-6 group hover:bg-mint/5 px-4 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-xl font-serif font-semibold text-charcoal group-hover:text-mint transition-colors">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="text-[10px] uppercase font-bold text-[#8b6838] bg-[#8b6838]/10 border border-[#8b6838]/30 px-2 py-0.5 rounded-md">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="text-xl sm:text-2xl font-serif font-bold text-[#1c6b5e] block">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Lunch CTA (High contrast text-charcoal on bg-mint & 44px min height) */}
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="bg-mint hover:bg-mint-dark text-charcoal font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer inline-flex items-center gap-2 min-h-[44px]"
              >
                <span>Book a Lunch Table</span>
                <ChevronRight className="w-4 h-4 text-charcoal" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Callout */}
        <div className="mt-14 sm:mt-16 p-6 sm:px-10 sm:py-8 rounded-3xl bg-coral-light text-charcoal flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="text-2xl sm:text-[1.7rem] font-serif leading-tight">Dietary options available</p>
            <p className="mt-2 text-base leading-relaxed text-pretty">
              Gluten free, dairy free and vegetarian dishes across all menus.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBooking}
            className="shrink-0 bg-charcoal hover:bg-black text-white font-semibold text-[15px] px-6 rounded-full transition-colors cursor-pointer min-h-[48px]"
          >
            Book a table
          </button>
        </div>

      </div>
    </section>
  );
}
