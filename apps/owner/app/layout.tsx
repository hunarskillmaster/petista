import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import '@petista/ui/styles.css';
import './globals.css';
import './petista.css';
import RouteTransition from './route-transition';

export const metadata: Metadata = {
  title: {
    default: 'PETISTA — Care, beautifully connected',
    template: '%s | PETISTA',
  },
  description: 'A thoughtful place to manage your pets and the care around them.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <RouteTransition />
        {children}
      </body>
    </html>
  );
}
