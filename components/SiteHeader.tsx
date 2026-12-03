'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MARQUEE_ITEMS, TOP_NAV_LINKS } from '@/lib/tomtom-data';

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-white text-[#FF1515]">
      {/* Top Marquee Banner */}
      <div className="w-full overflow-hidden border-b border-[#FF1515] py-2 select-none">
        <div className="animate-marquee flex items-center whitespace-nowrap text-[11px] sm:text-xs tracking-[0.08em] uppercase font-normal">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center">
              <span className="px-6 sm:px-10">{item}</span>
              <span aria-hidden="true" className="text-[10px]">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Centered Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="w-full flex items-center justify-center gap-5 sm:gap-8 py-3.5 px-4 text-[11px] sm:text-xs tracking-[0.08em] uppercase"
      >
        {TOP_NAV_LINKS.map((link) => {
          const isActive = !link.external && pathname === link.href;
          if (link.external) {
            const isMailto = link.href.startsWith('mailto:');
            return (
              <a
                key={link.label}
                href={link.href}
                target={isMailto ? undefined : '_blank'}
                rel={isMailto ? undefined : 'noopener noreferrer'}
                className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-1 focus-visible:outline-[#FF1515]"
              >
                {link.label}
              </a>
            );
          }

          return (
            <Link
              key={link.label}
              href={link.href}
              aria-current={isActive ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-1 focus-visible:outline-[#FF1515] ${
                isActive ? 'underline' : ''
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
