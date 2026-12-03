import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TOMTOM — Bangkok Street Food Stockholm',
  description: 'TOMTOM Bangkok Street Food in Stockholm at Hamngatan 10, 111 47 (PK Huset). Eat in or takeout.',
  openGraph: {
    title: 'TOMTOM — Bangkok Street Food Stockholm',
    description: 'TOMTOM Bangkok Street Food in Stockholm at Hamngatan 10, 111 47 (PK Huset). Eat in or takeout.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOMTOM — Bangkok Street Food Stockholm',
    description: 'TOMTOM Bangkok Street Food in Stockholm at Hamngatan 10, 111 47 (PK Huset). Eat in or takeout.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body suppressHydrationWarning className="min-h-screen bg-white text-[#FF1515] selection:bg-[#FF1515] selection:text-white">
        {children}
      </body>
    </html>
  );
}
