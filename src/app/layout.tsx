import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MG Entertainment | LED Walls, Sound & Live Event Production in Bengaluru',
    template: '%s | MG Entertainment',
  },
  description:
    'Established in 1985 in Vijayanagar, Bengaluru. MG Entertainment delivers LED walls, sound & PA systems, projection mapping, VJ visuals, and live streaming production.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'MG Entertainment',
    title: 'MG Entertainment | Stage, Visuals & Live Event Production',
    description:
      'LED walls, sound systems, projection mapping, and live streaming in Vijayanagar, Bengaluru since 1985.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'MG Entertainment',
  description:
    'Live event production, LED walls, sound & PA systems, projection mapping, and live streaming in Bengaluru.',
  foundingDate: '1985',
  telephone: '+91-98452-07421',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1134, 3rd Main Road, 2nd Cross Rd, near Karnataka Bank ATM, Vijayanagar',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560040',
    addressCountry: 'IN',
  },
  areaServed: 'Bengaluru, Karnataka',
  openingHours: 'Mo-Su 08:00-22:00',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="font-sans stage-noise min-h-screen bg-obsidian-900 text-titanium-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
