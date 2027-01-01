'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  PawPrint,
  Stethoscope,
  Calendar,
  ShoppingBag,
  Users,
  ChevronRight,
  MessageCircle,
  Clock,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  getSamplePets,
  getSampleProviders,
  getSampleServices,
  IS_SAMPLE_DATA,
} from '@/lib/data'
import type { Pet } from '@/types'

export default function DashboardPage() {
  const [variant, setVariant] = React.useState<'owner' | 'provider'>('owner')
  const pets = getSamplePets()
  const providers = getSampleProviders()
  const services = getSampleServices()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-navy-900">
            {variant === 'owner' ? "Peto's overview" : 'Business overview'}
          </h1>
          <p className="text-sm text-foreground-muted">
            {variant === 'owner'
              ? 'Here’s what’s happening with your pets and care.'
              : 'Here’s how your pet-care business is doing.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={variant === 'owner' ? 'default' : 'secondary'}>
            {variant === 'owner' ? 'Pet Owner' : 'Service Provider'}
          </Badge>
          <Button variant="outline" size="sm" onClick={() => setVariant((v) => (v === 'owner' ? 'provider' : 'owner'))}>
            Switch role
          </Button>
        </div>
      </div>

      {/* Sample data notice */}
      {IS_SAMPLE_DATA && (
        <div className="rounded-lg border border-gold-PREMIUM/30 bg-gold-PREMIUM/5 p-3 text-xs text-amber-800">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> Sample data
          </span>{' '}
          — This prototype uses clearly identified sample content. No real
          provider listings or bookings are functional without backend
          integration.
        </div>
      )}

      {/* Owner metrics */}
      {variant === 'owner' && (
        <>
          <div className="grid md:grid-cols-3 gap-4">
            <StatCard
              label="Pets"
              value={pets.length}
              icon={<PawPrint className="h-5 w-5" />}
              color="bg-blue-PRIMARY/10 text-blue-PRIMARY"
            />
            <StatCard
              label="Upcoming reminders"
              value={3}
              icon={<Calendar className="h-5 w-5" />}
              color="bg-gold-PREMIUM/15 text-amber-800"
            />
            <StatCard
              label="Health records"
              value={12}
              icon={<Stethoscope className="h-5 w-5" />}
              color="bg-blue-PRIMARY/10 text-blue-PRIMARY"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Pet overview */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Your pets</CardTitle>
                  <CardDescription>
                    {pets.length} pet{s(pets.length)} on PETISTA
                  </CardDescription>
                </div>
                <Link href="/pets/add">
                  <Button size="sm">Add pet</Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} />
                  ))}
                  {pets.length < 4 && (
                    <div className="flex flex-col items-center justify-center h-24 rounded-xl border-2 border-dashed border-border bg-ice-LIGHT text-foreground-muted text-sm">
                      Add another pet
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <QuickAction
                    icon={<Calendar className="h-4 w-4" />}
                    title="Book a vet visit"
                    description="Schedule a check-up for your pet"
                    href="/marketplace"
                  />
                  <QuickAction
                    icon={<ShoppingBag className="h-4 w-4" />}
                    title="Find a groomer"
                    description="Book a grooming appointment nearby"
                    href="/marketplace"
                  />
                  <QuickAction
                    icon={<MessageCircle className="h-4 w-4" />}
                    title="Ask PETISTA AI"
                    description="Everyday pet-care questions"
                    href="/ai"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent activity + nearby services */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ActivityItem
                    icon={<Stethoscope className="h-4 w-4 text-blue-PRIMARY" />}
                    title="Vaccination due"
                    body="Milo's rabies booster is due in 14 days."
                    time="2 days ago"
                  />
                  <ActivityItem
                    icon={<ShoppingBag className="h-4 w-4 text-gold-PREMIUM/90" />}
                    title="Booking confirmed"
                    body="Grooming appointment with Glamour Tails."
                    time="5 days ago"
                  />
                  <ActivityItem
                    icon={<PawPrint className="h-4 w-4 text-navy-700" />}
                    title="Health record added"
                    body="Milo's annual check-up completed."
                    time="1 week ago"
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Nearby services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {providers.slice(0, 3).map((p) => (
                    <ProviderCard key={p.id} provider={p} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {/* Provider view */}
      {variant === 'provider' && (
        <>
          <div className="grid md:grid-cols-3 gap-4">
            <StatCard label="Bookings this week" value={14} icon={<Calendar className="h-5 w-5" />} color="bg-blue-PRIMARY/10 text-blue-PRIMARY" />
            <StatCard label="Pending requests" value={3} icon={<MessageCircle className="h-5 w-5" />} color="bg-gold-PREMIUM/15 text-amber-800" />
            <StatCard label="Rating" value="4.9" icon={<PawPrint className="h-5 w-5" />} color="bg-blue-PRIMARY/10 text-blue-PRIMARY" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Booking overview</CardTitle>
                  <CardDescription>Upcoming and recent appointments</CardDescription>
                </div>
                <Link href="/providers/workspace">
                  <Button size="sm">Manage all</Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {SAMPLE_BOOKINGS.map((b) => (
                    <BookingItem key={b.id} booking={b} />
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Profile completion</CardTitle>
                <CardDescription>80% complete</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-1.5 flex-1 rounded-full bg-border" />
                  <span className="text-xs font-medium text-navy-700">80%</span>
                </div>
                <div className="h-1.5 w-3/4 rounded-full bg-blue-PRIMARY" />
                <ul className="space-y-3 text-sm text-foreground-muted">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500">✓</span> Business details
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500">✓</span> Services listed
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-500">⚠</span> Availability not set
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-500">⚠</span> ID verification pending
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/providers/workspace">
                  <Button size="sm" className="w-full">Complete profile</Button>
                </Link>
              </CardFooter>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending requests</CardTitle>
              </CardHeader>
              <CardContent>
                <EmptyList icon={<MessageCircle className="h-5 w-5 text-foreground-muted" />} title="No pending requests" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Recent customers</CardTitle>
              </CardHeader>
              <CardContent>
                <EmptyList icon={<Users className="h-5 w-5 text-foreground-muted" />} title="No recent customers" />
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

function s(n: number) {
  return n === 1 ? '' : 's'
}

function StatCard({ label, value, icon, color }: { label: string; value: number | string; icon: React.ReactNode; color: string }) {
  return (
    <Card>
      <CardContent className="pt-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg {color}">{icon}</div>
          <div>
            <p className="text-sm font-medium text-navy-900">{value}</p>
            <p className="text-xs text-foreground-muted">{label}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PetCard({ pet }: { pet: Pet }) {
  return (
    <Card className="hover:shadow-card transition-shadow cursor-pointer group">
      <div className="relative">
        <img
          src={pet.avatarUrl ?? 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=300&q=80'}
          alt={pet.name}
          className="aspect-square w-full object-cover rounded-lg border border-border"
        />
        <Badge variant="default" className="absolute top-2 right-2">
          {pet.species.charAt(0).toUpperCase() + pet.species.slice(1)}
        </Badge>
      </div>
      <div className="mt-3">
        <h4 className="font-semibold text-navy-900">{pet.name}</h4>
        <p className="text-xs text-foreground-muted">
          {pet.breed ?? pet.species} · {pet.dateOfBirth ? age(pet.dateOfBirth) + ' yrs' : ''}
        </p>
      </div>
    </Card>
  )
}

function age(dob: string) {
  const today = new Date()
  const birth = new Date(dob)
  let y = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) y -= 1
  return y
}

function QuickAction({ icon, title, description, href }: { icon: React.ReactNode; title: string; description: string; href: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 rounded-lg border border-border bg-white p-3 hover:bg-ice-LIGHT hover:shadow-soft transition-all duration-200">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-PRIMARY/10 text-blue-PRIMARY">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-navy-900">{title}</p>
        <p className="text-xs text-foreground-muted">{description}</p>
      </div>
      <ChevronRight className="h-4 w-4 ml-auto text-foreground-muted group-hover:text-navy-900 transition-colors" />
    </Link>
  )
}

function ActivityItem({ icon, title, body, time }: { icon: React.ReactNode; title: string; body: string; time: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ice-LIGHT shrink-0">{icon}</div>
      <div>
        <p className="text-sm font-medium text-navy-900">{title}</p>
        <p className="text-xs text-foreground-muted">{body}</p>
        <p className="text-xs text-foreground-muted">{time}</p>
      </div>
    </div>
  )
}

function ProviderCard({ provider }: { provider: { name?: string; businessName: string; location: string; rating: number; reviewCount: number; avatarUrl?: string } }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white shrink-0">
        {provider.avatarUrl ? (
          <img src={provider.avatarUrl} alt={provider.businessName} className="h-full w-full object-cover rounded-full" />
        ) : (
          <PawPrint className="h-5 w-5 text-foreground-muted" />
        )}
      </div>
      <div>
        <p className="text-sm font-semibold text-navy-900">{provider.businessName}</p>
        <p className="text-xs text-foreground-muted">{provider.location}</p>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-xs font-medium text-amber-600">{provider.rating.toFixed(1)}</span>
          <span className="text-xs text-foreground-muted">({provider.reviewCount})</span>
        </div>
      </div>
    </div>
  )
}

const SAMPLE_BOOKINGS = [
  { id: 'b1', pet: 'Milo', service: 'General Wellness Consultation', time: 'Tomorrow, 10:00 AM', status: 'confirmed' as const },
  { id: 'b2', pet: 'Luna', service: 'Full Groom & Spa Bath', time: 'Friday, 2:00 PM', status: 'pending' as const },
  { id: 'b3', pet: 'Kiwi', service: 'Nail trim', time: 'Wednesday, 4:00 PM', status: 'completed' as const },
]

function BookingItem({ booking }: { booking: { id: string; pet: string; service: string; time: string; status: 'pending' | 'confirmed' | 'completed' | 'cancelled' } }) {
  const statusColor = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-emerald-100 text-emerald-700',
    completed: 'bg-blue-100 text-blue-700',
    cancelled: 'bg-slate-100 text-slate-700',
  }[booking.status]
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-ice-LIGHT transition-colors">
      <div className="text-navy-700 text-sm font-medium">{booking.pet}</div>
      <div className="flex-1 text-sm text-foreground-muted">{booking.service}</div>
      <div className="text-xs text-foreground-muted">{booking.time}</div>
      <Badge variant="default" className={statusColor}>
        {booking.status}
      </Badge>
    </div>
  )
}

function EmptyList({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="h-32 flex flex-col items-center justify-center text-center rounded-lg border-2 border-dashed border-border bg-ice-LIGHT p-4">
      {icon}
      <h4 className="mt-3 text-sm font-semibold text-navy-900">{title}</h4>
    </div>
  )
}
