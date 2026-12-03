import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { ABOUT_CONTENT } from '@/lib/tomtom-data';

export const metadata: Metadata = {
  title: 'ABOUT — TOMTOM Bangkok Street Food',
  description: 'Our story: How TOMTOM Bangkok Street Food started from a dream in Asia 2003 to Stockholm.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#FF1515]">
      <SiteHeader />

      <main className="flex-1 flex items-center justify-center px-5 sm:px-10 py-10 sm:py-16">
        <div className="w-full max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-[1.05fr_1fr] gap-8 md:gap-12 items-start">
          {/* Left Column: Beach Photo */}
          <div className="w-full relative aspect-[363/285] bg-neutral-100 overflow-hidden">
            <Image
              src={ABOUT_CONTENT.imageSrc}
              alt={ABOUT_CONTENT.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right Column: OUR STORY & Text */}
          <div className="flex flex-col justify-start text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] leading-none tracking-[0.03em] uppercase font-normal mb-5">
              {ABOUT_CONTENT.title}
            </h1>

            <div className="space-y-3.5 text-xs sm:text-[13px] leading-[1.45] tracking-[0.01em]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === ABOUT_CONTENT.paragraphs.length - 1
                      ? 'pt-1 uppercase tracking-[0.05em]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
