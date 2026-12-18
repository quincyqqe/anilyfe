import { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import { Providers } from '@/providers/providers';
import { buildMetadata, SITE_URL } from '@/lib/utils/metadata';

import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  ...buildMetadata(),
  metadataBase: new URL(SITE_URL),
  applicationName: 'AniLyfe',

  verification: {
    google: 'GJR6boNc1yhVxvrihq4o9MIUA-k3s7kiEkAlsm7XovI',
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#090a0d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`dark bg-background font-sans ${inter.variable}`}>
      <body>
        <div className="relative z-10">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
