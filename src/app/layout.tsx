import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ToastProviderComponent } from '@/components/ui/toast'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PETISTA — All-in-One Pet Care',
  description:
    'PETISTA brings pet owners, veterinarians, groomers, trainers, walkers, sitters and pet-care providers together in one premium, unified platform.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${inter.variable} font-sans antialiased`}>
        <ToastProviderComponent>{children}</ToastProviderComponent>
      </body>
    </html>
  )
}
