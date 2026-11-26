import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import '@/styles/experience.css';
import { display, mono, sans } from './fonts';
import { site } from '@/content/site';
import { organizationJsonLd } from '@/lib/seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { MotionProvider } from '@/components/MotionProvider';
import { JsonLd } from '@/components/JsonLd';
import { Analytics } from '@/components/Analytics';
import { Preloader } from '@/components/Preloader';
import { PageTransition } from '@/components/PageTransition';
import { Cursor } from '@/components/Cursor';
import { Stage } from '@/components/stage/Stage';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Sand Casting Foundry in Punjab`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_IN', url: '/' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: '#0E0E0E', width: 'device-width', initialScale: 1 };

// Loader plays on every full reload, not on in-site page changes
const bootScript = `(function(){var d=document.documentElement;d.dataset.headerTheme='dark';if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion')})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body suppressHydrationWarning>
        <Preloader />
        <PageTransition />
        <a className="skip" href="#main">Skip to content</a>
        <MotionProvider />
        <Stage />
        <Cursor />
        <Header />
        <main id="main" className="site-main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <JsonLd data={organizationJsonLd()} />
        <Analytics />
      </body>
    </html>
  );
}
