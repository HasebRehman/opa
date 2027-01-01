'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import {
  CONTACT_LINKS,
  MENU_LINKS,
  PHONE,
  SocialLinks,
  VOUCHER_LINKS,
  type NavLink,
} from './siteInfo';

interface HeaderProps {
  onOpenBooking: () => void;
  onSelectMenuView?: (view: 'restaurant' | 'banquet' | 'lunch') => void;
  /** Set on pages with no dark photo behind the header, so it is solid from the start. */
  darkText?: boolean;
}

type NavItem = NavLink | { label: string; children: NavLink[] };

const NAV: NavItem[] = [
  { label: 'Menu', children: MENU_LINKS },
  { label: 'Private room', href: '/private-room' },
  { label: 'Functions', href: '/functions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Gift vouchers', children: VOUCHER_LINKS },
  { label: 'Contact', children: CONTACT_LINKS },
];

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

export default function Header({ onOpenBooking, onSelectMenuView, darkText = false }: HeaderProps) {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 40, () => false);
  const [mobileOpen, setMobileOpen] = useState(false);
  /** Which group is unfolded in the mobile menu */
  const [expanded, setExpanded] = useState<string | null>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const solid = scrolled || darkText;

  // While the drawer is open: lock page scroll, keep Tab inside it, close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const openButton = openButtonRef.current;
    drawerRef.current?.querySelector<HTMLElement>('[data-close]')?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
      if (e.key !== 'Tab' || !drawerRef.current) return;
      // Links inside folded groups are hidden, so they are left out of the Tab loop
      const items = Array.from(drawerRef.current.querySelectorAll<HTMLElement>('a[href], button')).filter(
        (el) => getComputedStyle(el).visibility !== 'hidden',
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      openButton?.focus();
    };
  }, [mobileOpen]);

  const handleNavigate = (href: string) => {
    if (href === '/menu') onSelectMenuView?.('restaurant');
    setMobileOpen(false);
    // Drops focus so an open dropdown closes when the link points at the current page
    (document.activeElement as HTMLElement | null)?.blur();
  };

  // Bar and dropdown links share one look: white, and mint when hovered or current
  const linkClass = (active: boolean) =>
    `flex items-center min-h-[44px] px-3 xl:px-4 text-[15px] xl:text-base font-semibold hover:text-mint transition-colors whitespace-nowrap ${
      active ? 'text-mint' : 'text-white'
    }`;

  return (
    <>
      <header className="group/header fixed top-0 inset-x-0 z-50 text-white">
        {/* Shade over photos, solid navy once scrolled or while a dropdown hangs from the bar */}
        <div
          className={`absolute inset-0 -bottom-8 bg-gradient-to-b from-[#0b1a28]/80 to-transparent transition-opacity duration-300 pointer-events-none ${
            solid ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          className={`absolute inset-0 bg-[#0b1a28] shadow-lg transition-opacity duration-200 pointer-events-none group-has-[[data-dropdown]:hover]/header:opacity-100 group-has-[[data-dropdown]:focus-within]/header:opacity-100 ${
            solid ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`relative max-w-7xl mx-auto px-5 sm:px-8 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 transition-[padding] duration-300 ${
            solid ? 'py-3' : 'py-4 sm:py-5'
          }`}
        >
          <Link href="/" className="shrink-0 justify-self-start" aria-label="Opa Bar + Mezze, home">
            <Image
              src="/images/logo-bg.png"
              alt=""
              width={206}
              height={109}
              className={`w-auto transition-[height] duration-300 ${solid ? 'h-10 sm:h-12' : 'h-11 sm:h-14'}`}
              preload
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center">
            {NAV.map((item) => {
              if ('href' in item) {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={linkClass(active)}
                  >
                    {item.label}
                  </Link>
                );
              }

              const active = item.children.some((child) => child.href === pathname);
              return (
                <div
                  key={item.label}
                  data-dropdown
                  className="relative group"
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') (document.activeElement as HTMLElement | null)?.blur();
                  }}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    // With a mouse, hover opens the list. Skipping focus stops it staying open after a click.
                    onMouseDown={(e) => {
                      if (window.matchMedia('(hover: hover)').matches) e.preventDefault();
                    }}
                    className={`${linkClass(active)} gap-1.5 cursor-default group-hover:text-mint group-focus-within:text-mint`}
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  </button>
                  {/* The 14px gap ends level with the bottom of the bar, so the panel looks part of it */}
                  <div className="absolute top-full left-0 pt-3.5 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-[opacity,visibility] duration-200">
                    <div className="min-w-[13rem] pt-1 pb-3 bg-[#0b1a28] rounded-b-2xl shadow-[0_24px_32px_-12px_rgba(11,26,40,0.5)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => handleNavigate(child.href)}
                          aria-current={pathname === child.href ? 'page' : undefined}
                          className={linkClass(pathname === child.href)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0 justify-self-end">
            <SocialLinks className="hidden xl:flex" />
            <button
              type="button"
              onClick={onOpenBooking}
              className="bg-mint hover:bg-mint-light text-charcoal font-semibold text-[15px] min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              Book a table
            </button>
            <button
              ref={openButtonRef}
              type="button"
              onClick={() => {
                // Start with the current page's group already unfolded
                const current = NAV.find(
                  (item) => 'children' in item && item.children.some((child) => child.href === pathname),
                );
                setExpanded(current?.label ?? null);
                setMobileOpen(true);
              }}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full border border-white/40 hover:text-mint transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Always mounted so it can slide both in and out */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-[60] bg-[#0b1a28] text-white flex flex-col lg:hidden duration-300 ease-out motion-reduce:transition-none ${
          mobileOpen
            ? 'visible opacity-100 translate-x-0 transition-[translate,opacity]'
            : 'invisible opacity-0 translate-x-full transition-[translate,opacity,visibility]'
        }`}
      >
        <div className="flex items-center justify-between px-5 sm:px-8 py-4">
          <Link href="/" onClick={() => handleNavigate('/')} aria-label="Opa Bar + Mezze, home">
            <Image src="/images/logo-bg.png" alt="" width={206} height={109} className="h-11 sm:h-14 w-auto" />
          </Link>
          <button
            type="button"
            data-close
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-white/40 hover:text-mint transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 pt-6 pb-4">
          {NAV.map((item) => {
            const rowClass = (active: boolean) =>
              `w-full flex items-center justify-between min-h-[56px] text-xl font-semibold hover:text-mint transition-colors ${
                active ? 'text-mint' : 'text-white'
              }`;

            if ('href' in item) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavigate(item.href)}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className={rowClass(pathname === item.href)}
                >
                  {item.label}
                </Link>
              );
            }

            const open = expanded === item.label;
            return (
              <div key={item.label}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setExpanded(open ? null : item.label)}
                  className={`${rowClass(open || item.children.some((child) => child.href === pathname))} cursor-pointer`}
                >
                  {item.label}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
                    open ? 'grid-rows-[1fr] visible' : 'grid-rows-[0fr] invisible'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-2 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => handleNavigate(child.href)}
                          aria-current={pathname === child.href ? 'page' : undefined}
                          className={`flex items-center min-h-[46px] text-base font-medium hover:text-mint transition-colors ${
                            pathname === child.href ? 'text-mint' : 'text-white/75'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="px-5 sm:px-8 pt-3 pb-5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full bg-mint hover:bg-mint-light text-charcoal font-semibold text-base min-h-[52px] rounded-full transition-colors cursor-pointer"
          >
            Book a table
          </button>
          <div className="mt-3 flex items-center justify-between gap-3">
            <a
              href={PHONE.href}
              className="inline-flex items-center gap-2.5 min-h-[44px] font-medium hover:text-mint transition-colors"
            >
              <Phone className="w-5 h-5 text-mint" />
              {PHONE.label}
            </a>
            <SocialLinks className="-mr-3" />
          </div>
        </div>
      </div>
    </>
  );
}
