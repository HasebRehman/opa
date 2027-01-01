/** Links and contact details shared by the header, footer and visit section. */
export interface NavLink {
  label: string;
  href: string;
}

export const MENU_LINKS: NavLink[] = [
  { label: 'Restaurant menu', href: '/menu' },
  { label: 'Greek Feast Banquet, $64', href: '/greek-feast' },
  { label: 'Lunch specials', href: '/lunch-specials' },
];

export const VENUE_LINKS: NavLink[] = [
  { label: 'Private room', href: '/private-room' },
  { label: 'Functions', href: '/functions' },
  { label: 'Gallery', href: '/gallery' },
];

export const VOUCHER_LINKS: NavLink[] = [
  { label: 'Opa gift voucher', href: '/opa-gift-voucher' },
  { label: 'Tassis Group gift voucher', href: '/tassis-gift-voucher' },
];

export const CONTACT_LINKS: NavLink[] = [
  { label: 'Contact us', href: '/contact' },
  { label: 'Careers', href: '/careers' },
  { label: 'Business opportunities', href: '/business-opportunities' },
];

export const PHONE = { label: '(07) 3003 0000', href: 'tel:0730030000' };

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Opa+Bar+Mezze+123+Eagle+Street+Brisbane';

export function SocialLinks({ className = '' }: { className?: string }) {
  const link =
    'w-11 h-11 flex items-center justify-center hover:text-mint transition-colors';
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <a href="https://www.instagram.com/opa_bar_mezze/" target="_blank" rel="noreferrer" aria-label="Instagram" className={link}>
        <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      </a>
      <a href="https://www.facebook.com/opabarmezze" target="_blank" rel="noreferrer" aria-label="Facebook" className={link}>
        <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
        </svg>
      </a>
    </div>
  );
}
