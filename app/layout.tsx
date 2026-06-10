import './globals.css';
import type { Metadata } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});
const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap'
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stormborne.studio'),
  title: {
    default: 'Stormborne — Web design & AI automation studio',
    template: '%s · Stormborne'
  },
  description:
    'Stormborne is a UK-based studio for ambitious teams. We design and build websites, brands, and AI systems that compound — taste, speed, and engineering rigour in one place.',
  openGraph: {
    title: 'Stormborne — Web design & AI automation studio',
    description:
      'Websites and AI that compound. A studio that ships taste, speed, and engineering rigour together.',
    type: 'website',
    siteName: 'Stormborne'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stormborne — Web design & AI automation studio',
    description: 'Websites and AI that compound. A studio for ambitious teams.'
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
