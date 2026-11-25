import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/AppShell';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'ABHIVYAKTI INDIA | Handcrafted Women Ethnic & Fusion Wear Jaipur',
    template: '%s | ABHIVYAKTI INDIA',
  },
  description:
    'Shop direct from our Jaipur factory: Pure Cotton Kurtis, Flared Anarkali Suit Sets with Dupatta, Festive Co-ords & Ethnic Dresses. Pan-India Express Delivery & Easy 7-Day Returns.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/tab_logo.png', sizes: 'any', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/tab_logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  keywords: [
    'ABHIVYAKTI INDIA',
    'Jaipur Kurtis',
    'Ethnic Sets with Dupatta',
    'Anarkali Suit Sets',
    'Co-ord Sets',
    'Ethnic Dresses',
    'Jaipur Cotton Suits',
    'Pure Mulmul Kurtis',
  ],
  authors: [{ name: 'ABHIVYAKTI INDIA' }],
  openGraph: {
    title: 'ABHIVYAKTI INDIA | Handcrafted Women Ethnic & Fusion Wear',
    description:
      'Direct from Jaipur factory: Ethnic sets, cotton kurtis, co-ords & dresses. Free shipping above ₹799.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#1A1A1A] antialiased selection:bg-[#8B1E24] selection:text-white">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
