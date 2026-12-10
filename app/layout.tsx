import type { Metadata } from 'next';
import './globals.css';
import { copy } from '@/lib/copy';

export const metadata: Metadata = {
  title: copy.storeName,
  description: copy.tagline,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
