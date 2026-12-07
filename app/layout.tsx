import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wanted Barber Shop – prémium barbershop Szegeden',
  description:
    'Wanted Barber Shop, Honvéd tér 5, Szeged. Hajvágás, szakálligazítás és klasszikus borotválás. Foglalj időpontot online.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
