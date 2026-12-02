import './globals.css';
import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SILAA — The Garden Café | Jubilee Hills, Hyderabad',
  description:
    'A place to slow down, gather, taste and listen. SILAA — The Garden Café in Jubilee Hills, Hyderabad. A cinematic garden café experience.',
  keywords: [
    'SILAA',
    'The Garden Cafe',
    'Jubilee Hills',
    'Hyderabad',
    'cafe',
    'garden cafe',
    'live music',
    'vegetarian food',
  ],
  openGraph: {
    title: 'SILAA — The Garden Café',
    description:
      'Step outside. Step into SILAA. A garden café in Jubilee Hills, Hyderabad.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SILAA — The Garden Café',
    description:
      'Step outside. Step into SILAA. A garden café in Jubilee Hills, Hyderabad.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans-body antialiased">{children}</body>
    </html>
  );
}
