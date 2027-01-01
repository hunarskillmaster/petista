'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, PawPrint, Stethoscope, ShoppingBag, Users, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/pets', label: 'Pets', icon: PawPrint },
  { href: '/health', label: 'Health', icon: Stethoscope },
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
  { href: '/community', label: 'Community', icon: Users },
]

export function MobileBottomNav() {
  const pathname = usePathname()
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-white/90 backdrop-blur-md">
      <div className="flex max-w-[640px] mx-auto px-4 py-3">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = pathname === tab.href
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-1 text-sm font-medium transition-colors',
                active ? 'text-blue-PRIMARY' : 'text-foreground-muted',
              )}
            >
              <Icon className={cn('h-5 w-5', active ? 'text-blue-PRIMARY' : 'text-foreground-muted')} />
              <span className={cn('leading-none', active ? 'font-semibold' : 'font-medium')}>{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
