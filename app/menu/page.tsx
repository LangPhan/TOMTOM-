import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { MENU_CATEGORIES, MENU_HEADER, MenuItem } from '@/lib/tomtom-data';

export const metadata: Metadata = {
  title: 'MENU — TOMTOM Bangkok Street Food',
  description: 'Explore the TOMTOM Bangkok Street Food menu in Stockholm. Eat in or takeout.',
};

function MenuBadge({ badge }: { badge: NonNullable<MenuItem['badge']> }) {
  if (badge === 'STAFF TOP PICK') {
    return (
      <span
        title="Staff Top Pick"
        className="inline-flex flex-col items-center justify-center w-7 h-7 rounded-full bg-[#FF1515] text-white text-[5.5px] leading-[1.05] tracking-tight font-bold uppercase text-center shrink-0 select-none"
      >
        <span>STAFF</span>
        <span>TOP</span>
        <span>PICK</span>
      </span>
    );
  }

  return (
    <span
      title="Gold"
      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FF1515] text-white text-[6.5px] leading-none tracking-tight font-bold uppercase text-center shrink-0 select-none"
    >
      GOLD
    </span>
  );
}

export default function MenuPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#FF1515]">
      <SiteHeader />

      <main className="flex-1 w-full max-w-[600px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        {/* Menu Page Title & Subtitle */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl tracking-[0.06em] uppercase font-normal mb-2">
            {MENU_HEADER.title}
          </h1>
          <div className="text-xs sm:text-[13px] tracking-[0.08em] uppercase leading-snug">
            {MENU_HEADER.subtitleLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        {/* Menu Categories */}
        <div className="space-y-9">
          {MENU_CATEGORIES.map((category) => (
            <section key={category.id} aria-labelledby={`heading-${category.id}`}>
              <h2
                id={`heading-${category.id}`}
                className="text-base sm:text-[17px] tracking-[0.05em] uppercase font-normal pb-1.5 border-b border-[#FF1515]"
              >
                {category.title}
              </h2>

              <ul className="pt-2.5 space-y-3">
                {category.items.map((item) => (
                  <li key={item.name} className="text-left">
                    <div className="flex items-baseline justify-between gap-4">
                      {/* Dish Name + Optional Stamp Badge */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xs sm:text-[13px] tracking-[0.04em] uppercase font-normal">
                          {item.name}
                        </span>
                        {item.badge && <MenuBadge badge={item.badge} />}
                      </div>

                      {/* Spice Indicator (+ or ++) and Price */}
                      <div className="flex items-baseline gap-5 shrink-0 tabular-nums text-xs sm:text-[13px] tracking-[0.04em]">
                        {item.spice && (
                          <span aria-label={`Spice level ${item.spice}`} className="font-normal">
                            {item.spice}
                          </span>
                        )}
                        <span className="w-8 text-right font-normal">{item.price}</span>
                      </div>
                    </div>

                    {/* Dish Description */}
                    {item.description && (
                      <p className="text-[10.5px] sm:text-[11px] leading-relaxed tracking-[0.01em] text-[#FF1515]/90 mt-0.5 pr-12">
                        {item.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Bottom rule under Drinks section matching menu layout */}
          <div className="border-b border-[#FF1515] pt-2" />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
