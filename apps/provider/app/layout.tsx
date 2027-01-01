import type { ReactNode } from 'react';
import '@petista/ui/styles.css';
import './globals.css';
export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
