'use client'

import * as React from 'react'
import { Search, Filter, PawPrint, Stethoscope, MessageCircle, MapPin, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { getSampleProviders, getSampleServices, IS_SAMPLE_DATA } from '@/lib/data'
import Link from 'next/link'
import type { Provider, Service } from '@/types'

const SERVICE_TYPES = [
  { value: 'veterinarian', label: 'Veterinarian', icon: Stethoscope },
  { value: 'groomer', label: 'Groomer', icon: PawPrint },
  { value: 'trainer', label: 'Trainer', icon: PawPrint },
  { value: 'pet-sitter', label: 'Pet sitter', icon: PawPrint },
  { value: 'dog-walker', label: 'Dog walker', icon: PawPrint },
  { value: 'other', label: 'Other', icon: PawPrint },
]

export default function MarketplacePage() {
  const providers = getSampleProviders()
  const services = getSampleServices()
  const [query, setQuery] = React.useState('')
  const [serviceType, setServiceType] = React.useState('all')
  const [sort, setSort] = React.useState('rating')

  const filtered = providers.filter((p) => {
    const matchQuery =
      p.businessName.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase())
    const matchType = serviceType === 'all' || p.serviceTypes.includes(serviceType as any)
    return matchQuery && matchType
  })

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating
    if (sort === 'name') return a.businessName.localeCompare(b.businessName)
    return b.reviewCount - a.reviewCount
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-navy-900">Find a provider</h1>
          <p className="text-sm text-foreground-muted">
            Veterinarians, groomers, trainers, sitters, dog walkers and other
            pet-care professionals near you.
          </p>
        </div>
        <Button>
          <Search className="h-4 w-4 mr-1.5" /> Search providers
        </Button>
      </div>

      {IS_SAMPLE_DATA && (
        <div className="rounded-lg border border-gold-PREMIUM/30 bg-gold-PREMIUM/5 p-3 text-xs text-amber-800">
          Sample content — provider listings are prototype data. Bookings are
          not functional without backend integration.
        </div>
      )}

      {/* Search & filters */}
      <Card className="shadow-sm">
        <CardContent className="p-5">
          <div className="grid md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted h-4 w-4" />
              <Input
                placeholder="Search providers, services, location…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="md:col-span-4">
              <Label className="block text-xs font-medium text-navy-700 mb-2 uppercase tracking-wider">Service type</Label>
              <div className="flex gap-2">
                <button
                  onClick={() => setServiceType('all')}
                  className={cn(
                    'flex-1 px-3 py-2 rounded-md border text-sm font-medium transition-colors',
                    serviceType === 'all'
                      ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY'
                      : 'border-border bg-white text-foreground-muted hover:bg-ice-LIGHT',
                  )}
                >
                  All
                </button>
                {SERVICE_TYPES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setServiceType(t.value)}
                    className={cn(
                      'flex-1 px-3 py-2 rounded-md border text-sm font-medium transition-colors',
                      serviceType === t.value
                        ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY'
                        : 'border-border bg-white text-foreground-muted hover:bg-ice-LIGHT',
                    )}
                  >
                    <t.icon className="h-3.5 w-3.5 mr-1.5" />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-3">
              <Label className="block text-xs font-medium text-navy-700 mb-2 uppercase tracking-wider">Sort by</Label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-border bg-white text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50"
              >
                <option value="rating">Top rated</option>
                <option value="name">Name (A–Z)</option>
                <option value="reviews">Most reviewed</option>
              </select>
            </div>
          </div>
          <p className="mt-3 text-xs text-foreground-muted">
            {sorted.length} provider{s(sorted.length)} found
          </p>
        </CardContent>
      </Card>

      {/* Provider grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.length > 0 ? (
          sorted.map((provider) => <ProviderCard key={provider.id} provider={provider} />)
        ) : (
          <div className="col-span-full">
            <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border-2 border-dashed border-border bg-ice-LIGHT">
              <Search className="h-12 w-12 text-foreground-muted mb-3" />
              <h3 className="text-lg font-semibold text-navy-900">No providers found</h3>
              <p className="text-sm text-foreground-muted mt-1">
                Try adjusting your search or filters.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('text-xs font-medium text-navy-700', className)}>{children}</span>
  )
}

function ProviderCard({ provider }: { provider: Provider }) {
  const primaryType = provider.serviceTypes[0]
  return (
    <Card className="hover:shadow-card transition-shadow duration-200 group">
      <CardHeader className="p-0">
        <div className="aspect-video overflow-hidden rounded-xl border border-border">
          <img
            src={provider.coverImageUrl ?? 'https://images.unsplash.com/photo-1551084832-e1628e978353?auto=format&fit=crop&w=800&q=80'}
            alt={provider.businessName}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex items-center justify-between p-4">
          <div>
            <h3 className="font-semibold text-navy-900">{provider.businessName}</h3>
            <p className="text-xs text-foreground-muted">{provider.location}</p>
          </div>
          <Badge variant="default" className="text-[10px] px-2 py-1">
            {primaryType.charAt(0).toUpperCase() + primaryType.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-foreground-muted line-clamp-2">
          {provider.description}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs font-medium text-amber-600">{provider.rating.toFixed(1)}</span>
          <span className="text-xs text-foreground-muted">({provider.reviewCount})</span>
          {provider.isVerified && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-[10px]">
              ✓
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <div className="grid grid-cols-2 gap-2">
          <Link href={`/providers/${provider.id}`}>
            <Button variant="outline" size="sm" className="w-full">
              Profile
            </Button>
          </Link>
          <Button size="sm" className="w-full">
            Book
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

function s(n: number) {
  return n === 1 ? '' : 's'
}
