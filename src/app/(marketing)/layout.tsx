'use client'

import * as React from 'react'
import { MarketingNavigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'

/* Marketing layout wraps public pages (landing + auth) with the top nav + footer */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-svh bg-white">
      <MarketingNavigation />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
