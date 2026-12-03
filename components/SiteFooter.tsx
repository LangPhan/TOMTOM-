import { ArrowUpRight } from 'lucide-react';
import { FOOTER_LINKS } from '@/lib/tomtom-data';

export default function SiteFooter() {
  return (
    <footer className="w-full bg-white text-[#FF1515] py-6 px-4">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[11px] sm:text-xs tracking-[0.08em]">
        {FOOTER_LINKS.map((item) => {
          if (!item.href) {
            return (
              <span
                key={item.label}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <span>{item.label}</span>
                {item.hasArrow && <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />}
              </span>
            );
          }

          const isMailto = item.href.startsWith('mailto:');
          return (
            <a
              key={item.label}
              href={item.href}
              target={isMailto ? undefined : '_blank'}
              rel={isMailto ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-1 focus-visible:outline-[#FF1515]"
            >
              <span>{item.label}</span>
              {item.hasArrow && <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />}
            </a>
          );
        })}
      </div>
    </footer>
  );
}
