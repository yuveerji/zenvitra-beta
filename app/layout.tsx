import type { Metadata, Viewport } from 'next';
import { Playfair_Display, JetBrains_Mono, Inter, Outfit, Space_Grotesk, Plus_Jakarta_Sans, Instrument_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

import { AppProviders } from '@/components/providers/AppProviders';

export const viewport: Viewport = {
  themeColor: '#080D19',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'ZENVITRA — Meaningful Change Starts With Youth',
  description: 'A youth-driven ecosystem for dialogue, debate, and real-world impact.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/icon-192.png',
    shortcut: '/favicon.ico',
    apple: '/icons/icon-192.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Zenvitra',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} ${outfit.variable} ${spaceGrotesk.variable} ${playfair.variable} ${jetbrainsMono.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        {/* Mobile & PWA Meta */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* High-Performance Font & CDN Preconnects */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Load Clash Display from Fontshare CDN */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap"
          rel="stylesheet"
        />

        {/* 10+ GOATED Typography Fonts for Stories & Platform */}
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cinzel:wght@400;500&family=Cinzel+Decorative:wght@700&family=Dancing+Script:wght@700&family=Forum&family=Montserrat:wght@300;400;500&family=Orbitron:wght@700;900&family=Permanent+Marker&family=Prata&family=Special+Elite&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />

        {/* Zero-Flash Persistent Theme Initialization (Light / Dark / System) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem('zenvitra-theme');var r=(p==='light'||p==='dark')?p:(p==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):'dark');var d=document.documentElement;d.classList.remove('light','dark');d.classList.add(r);d.setAttribute('data-theme',r);d.style.colorScheme=r;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',r==='light'?'#F4F2ED':'#080D19');}}catch(e){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />

        {/* Preload Hero Monolith Image for Instant LCP */}
        <link
          rel="preload"
          as="image"
          href="/assets/new-hero-monolith.png"
          type="image/png"
        />
      </head>
      <body suppressHydrationWarning className="bg-[var(--color-bg)] text-[var(--color-text-primary)] antialiased grain-overlay">
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}