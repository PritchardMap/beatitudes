import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catholic Church of the Beatitudes — Zwavelpoort, Pretoria',
  description:
    'Welcome to the Catholic Church of the Beatitudes, a vibrant parish community in Zwavelpoort, Pretoria. Join us for Mass, events, and fellowship.',
  keywords: [
    'Catholic Church',
    'Beatitudes',
    'Zwavelpoort',
    'Pretoria',
    'Mass',
    'Parish',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Catholic Church of the Beatitudes',
    description: 'A welcoming community of faith in Zwavelpoort, Pretoria',
    url: 'https://beatitudes.org.za',
    siteName: 'Catholic Church of the Beatitudes',
    locale: 'en_ZA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
