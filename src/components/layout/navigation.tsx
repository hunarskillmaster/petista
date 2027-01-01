'use client'

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
  PawPrint,
  Menu,
  X,
  Stethoscope,
  ShoppingBag,
  Users,
  HeartPulse,
  LayoutDashboard,
  ChevronDown as LucideChevronDown,
} from 'lucide-react'
import { MobileBottomNav } from './mobile-bottom-nav'

const NAV_ITEMS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'For pet owners', href: '#pet-owner' },
  { label: 'For providers', href: '#service-provider' },
  { label: 'PETISTA AI', href: '#petista-ai' },
  { label: 'Community', href: '#community' },
]

function ButtonMarketing({
  className,
  fullWidth,
  children,
}: {
  className?: string
  fullWidth?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-navy-800 transition-colors',
        fullWidth && 'w-full',
        className,
      )}
    >
      {children}
    </button>
  )
}

/* ==========================================================================
   Marketing (public) top navigation
   ========================================================================== */

export function MarketingNavigation() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[50] bg-white/80 backdrop-blur-md border-b border-border"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-PRIMARY">
              <PawPrint className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-navy-900 tracking-tight">
              PETISTA
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-foreground-muted hover:text-navy-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="text-sm font-medium text-foreground-muted hover:text-navy-900"
              >
                Log in
              </Link>
              <ButtonMarketing>Get started</ButtonMarketing>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-navy-900"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={cn(
          'md:hidden bg-white border-t border-border',
          isOpen
            ? 'max-h-[70vh] opacity-100 overflow-y-auto'
            : 'max-h-0 opacity-0 overflow-hidden',
          'transition-all duration-300',
        )}
      >
        <div className="px-4 py-4 space-y-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium text-foreground-muted hover:text-navy-900 py-2"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 space-y-2">
            <Link
              href="/auth/login"
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium text-foreground-muted hover:text-navy-900 py-2"
            >
              Log in
            </Link>
            <ButtonMarketing fullWidth>Get started</ButtonMarketing>
          </div>
        </div>
      </div>
    </nav>
  )
}

/* ==========================================================================
   Dashboard shell (sidebar + top bar)
   ========================================================================== */

export interface DashboardShellProps {
  children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  return (
    <div className="flex h-screen bg-white">
      {/* Mobile backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full w-64 border-r border-border bg-white z-50 transform transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:relative lg:translate-x-0 lg:static lg:w-64',
        )}
        aria-label="Dashboard navigation"
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-PRIMARY">
              <PawPrint className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-navy-900">PETISTA</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 text-navy-900 hover:bg-ice-LIGHT rounded-md"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-4">
          <RoleSwitcher />
        </div>

        <nav className="px-2 space-y-0.5" aria-label="Dashboard sections">
          {DASHBOARD_NAV.map((item) => (
            <DashboardNavItem key={item.label} item={item} />
          ))}
        </nav>
      </aside>

      {/* Top bar + content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex h-16 items-center justify-between px-6 border-b border-border bg-white/50 backdrop-blur-sm">
          <button
            onClick={() => setSidebarOpen((p) => !p)}
            className="lg:hidden p-2 text-navy-900 hover:bg-ice-LIGHT rounded-md"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1 max-w-3xl mx-auto">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search pets, providers, services…"
                className="w-full pl-9 pr-4 py-1.5 rounded-full border border-border bg-ice-LIGHT text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="p-2 text-foreground-muted hover:bg-ice-LIGHT rounded-full"
              aria-label="Notifications"
            >
              <HeartPulse className="h-5 w-5" />
            </button>
            <ProfileTrigger />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-ice-LIGHT p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>

      <MobileBottomNav />
    </div>
  )
}

const DASHBOARD_NAV = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Pets', href: '/pets', icon: PawPrint },
  { label: 'Health', href: '/health', icon: Stethoscope },
  { label: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
  { label: 'Community', href: '/community', icon: Users },
]

function DashboardNavItem({ item }: { item: { label: string; href: string; icon: React.ElementType } }) {
  const Icon = item.icon
  return (
    <a
      href={item.href}
      className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-foreground-muted hover:bg-ice-LIGHT hover:text-navy-900 transition-colors"
    >
      <Icon className="h-5 w-5 shrink-0" />
      {item.label}
    </a>
  )
}

/* Role switcher — represents an approved provider role (not self-grantable) */
function RoleSwitcher() {
  const [open, setOpen] = React.useState(false)
  const roles = [
    { value: 'owner' as const, label: 'Pet Owner' },
    { value: 'provider' as const, label: 'Service Provider' },
  ]
  const active = 'owner'

  return (
    <div className="relative inline-block w-full">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg border border-border bg-white text-navy-900 text-sm font-medium hover:bg-ice-LIGHT transition-colors"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="font-semibold">{active === 'owner' ? 'Pet Owner' : 'Service Provider'}</span>
        <span className="ml-auto text-foreground-muted text-xs">Switch role</span>
        <ChevronIcon className={cn('h-4 w-5', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute left-0 top-full w-full mt-1 rounded-lg border border-border bg-white shadow-float py-1 z-20">
          {roles.map((r) => (
            <button
              key={r.value}
              onClick={() => setOpen(false)}
              className={cn(
                'flex w-full items-center px-3 py-2 text-sm transition-colors',
                r.value === active
                  ? 'bg-blue-PRIMARY/10 text-blue-PRIMARY font-semibold'
                  : 'text-foreground-muted hover:bg-ice-LIGHT hover:text-navy-900',
              )}
            >
              {r.label}
              {r.value === active && (
                <span className="ml-auto text-xs text-blue-PRIMARY">Active</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <LucideChevronDown className={className} />
  )
}

function ProfileTrigger() {
  return (
    <div className="relative inline-block">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-white text-sm font-medium text-navy-900 hover:bg-ice-LIGHT transition-colors">
        <AvatarBadge className="h-7 w-7" />
        <span className="hidden sm:inline">Aanya</span>
        <ChevronIcon className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

function AvatarBadge({ className }: { className?: string }) {
  return (
    <div className={cn('flex shrink-0 items-center justify-center rounded-full bg-ice-LIGHT', className)}>
      <svg className="h-4 w-4 text-foreground-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="7" />
        <path d="M5 21c1.9 0 3.5-1.6 4-3 0-1.3 0.7-2.5 1.5-3 1.4-0.8 3-0.8 4.4 0 0.8 0.5 1.5 1.7 1.5 3 0.5 1.4 2.1 3 4 3" />
      </svg>
    </div>
  )
}
