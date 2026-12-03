import Image from 'next/image';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#FF1515]">
      <SiteHeader />

      {/* Main Frontpage Hero matching Vardag template sizing & TOM [POSTER] TOM layout */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <h1 className="sr-only">TOMTOM — Bangkok Street Food Stockholm</h1>

        {/* Center Logo & Poster Lockup: TOM [Poster] TOM */}
        <div className="w-full max-w-[1160px] mx-auto flex flex-col items-center justify-center">
          <div className="w-full grid grid-cols-[1fr_auto_1fr] items-center justify-items-center gap-3 sm:gap-6 md:gap-8 lg:gap-10">
            {/* Left TOM */}
            <div className="w-full flex justify-end">
              <div className="relative w-full aspect-[3935/1432] max-w-[140px] sm:max-w-[260px] md:max-w-[360px] lg:max-w-[420px]">
                <Image
                  src="/assets/aistudio/tom_red.png"
                  alt="TOM"
                  fill
                  priority
                  sizes="(max-width: 768px) 32vw, 35vw"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Center Poster Image (TOMTOM HAMNGATAN 10, 111 47) */}
            <div className="relative w-[115px] sm:w-[200px] md:w-[270px] lg:w-[310px] aspect-[2701/3375] shadow-sm overflow-hidden bg-neutral-50 shrink-0">
              <Image
                src="/assets/aistudio/poster_cropped.png"
                alt="TOMTOM Hamngatan 10, 111 47 poster"
                fill
                priority
                sizes="(max-width: 768px) 200px, 310px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right TOM */}
            <div className="w-full flex justify-start">
              <div className="relative w-full aspect-[3935/1432] max-w-[140px] sm:max-w-[260px] md:max-w-[360px] lg:max-w-[420px]">
                <Image
                  src="/assets/aistudio/tom_red.png"
                  alt="TOM"
                  fill
                  priority
                  sizes="(max-width: 768px) 32vw, 35vw"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Subtitle below hero lockup */}
          <p className="mt-7 sm:mt-9 text-center text-xs sm:text-sm tracking-[0.14em] uppercase font-normal">
            BANGKOK STREET FOOD <span className="mx-1.5" aria-hidden="true">•</span> STOCKHOLM
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
