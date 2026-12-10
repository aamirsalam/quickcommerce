import type { Metadata, Viewport } from 'next';
import { Mukta } from 'next/font/google';
import './globals.css';
import { copy } from '@/lib/copy';
import { CartProvider } from '@/components/CartProvider';
import { DemoBar } from '@/components/DemoBar';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

const mukta = Mukta({ subsets: ['latin', 'devanagari'], weight: ['400', '600'], variable: '--font-mukta', display: 'swap' });

export const metadata: Metadata = {
  title: { default: `${copy.storeName}: ${copy.tagline}`, template: `%s | ${copy.storeName}` },
  description: copy.tagline,
  robots: { index: false, follow: false }, // demo store
};

export const viewport: Viewport = { themeColor: '#f7f6f3', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-IN" className={mukta.variable}>
      <body>
        <a href="#main" className="skip-link">{copy.nav.skip}</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
        <DemoBar />
      </body>
    </html>
  );
}
