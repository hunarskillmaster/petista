'use client'

import * as React from 'react'
import { Calendar, Users, PawPrint, Star, Settings, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function ProviderWorkspacePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-navy-900">Provider workspace</h1>
        <p className="text-sm text-foreground-muted">
          Manage your Paws & Claws Veterinary Clinic listing, bookings and
          availability. Provider role is an approved role.
        </p>
      </div>

      {/* Provider profile card */}
      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-white overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1622262367729-1b87fcb7ee2a?auto=format&fit=crop&w=200&q=80"
                alt="Paws & Claws Clinic"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold text-navy-900">Paws & Claws Veterinary Clinic</h2>
                <Badge variant="default" className="text-[10px] px-2 py-1">Verified · Approved provider</Badge>
              </div>
              <p className="text-sm text-foreground-muted">Bandra West, Mumbai · Veterinarian</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Edit profile</Button>
            <Button size="sm">Manage services</Button>
          </div>
        </CardHeader>
        <CardContent className="grid md:grid-cols-4 gap-4 pt-6">
          <StatTile label="Rating" value="4.9" sub="(128 reviews)" />
          <StatTile label="Bookings this month" value="42" />
          <StatTile label="Pending requests" value="3" sub="Awaiting action" />
          <StatTile label="Profile completion" value="80%" />
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Services */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <div>
              <CardTitle>Services</CardTitle>
              <CardDescription>Services you offer and pricing.</CardDescription>
            </div>
            <Link href="/providers/workspace">
              <Button size="sm">Add service</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {SERVICES.map((svc) => (
                <ServiceRow key={svc.id} service={svc} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Availability + bookings sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Availability</CardTitle>
              <CardDescription>Set when you can take appointments.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-foreground-muted">
                <div className="flex items-center justify-between">
                  <span>Monday – Saturday</span>
                  <span className="text-navy-900 font-medium">10:00 AM – 7:00 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Sunday</span>
                  <span className="text-amber-600 font-medium">Closed</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Edit availability
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent booking requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {BOOKINGS.map((b) => (
                  <BookingRow key={b.id} booking={b} />
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Link href="/providers/workspace">
                <Button size="sm" className="w-full">Manage all bookings</Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Reviews</CardTitle>
            <CardDescription>What pet parents say.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl font-bold text-navy-900">4.9</span>
              <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
              <span className="text-xs text-foreground-muted ml-auto">128 reviews</span>
            </div>
            <div className="space-y-2 text-sm">
              {REVIEWS.map((r) => (
                <ReviewRow key={r.id} review={r} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Business settings</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-foreground-muted">
              <li className="flex items-center justify-between">
                <span>Business visibility</span>
                <span className="text-emerald-500 font-medium">Public</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Instant booking</span>
                <span className="text-amber-600 font-medium">Request approval</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Service area</span>
                <span className="text-navy-900 font-medium">Mumbai</span>
              </li>
            </ul>
            <CardFooter>
              <Link href="/providers/workspace">
                <Button size="sm" className="w-full">Open settings</Button>
              </Link>
            </CardFooter>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatTile({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-foreground-muted uppercase tracking-wider">{label}</p>
      <p className="text-lg font-semibold text-navy-900">{value}</p>
      {sub && <p className="text-xs text-foreground-muted">{sub}</p>}
    </div>
  )
}

const SERVICES = [
  { id: 's1', name: 'General Wellness Consultation', price: '₹700', duration: '30 min' },
  { id: 's2', name: 'Dental Cleaning', price: '₹3,500', duration: '60 min' },
  { id: 's3', name: 'Vaccination Package', price: '₹1,200', duration: '20 min' },
]

function ServiceRow({ service }: { service: { id: string; name: string; price: string; duration: string } }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-ice-LIGHT transition-colors">
      <div>
        <p className="text-sm font-medium text-navy-900">{service.name}</p>
        <p className="text-xs text-foreground-muted">{service.duration} · {service.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="h-8 px-2">Edit</Button>
        <Button variant="ghost" size="sm" className="h-8 p-1.5" aria-label="Delete">
          <ChevronRight className="h-3 w-3 rotate-90" />
        </Button>
      </div>
    </div>
  )
}

const BOOKINGS = [
  { id: 'b1', pet: 'Milo', owner: 'Aanya Sharma', service: 'Wellness Consultation', time: 'Tomorrow, 10:00 AM', status: 'pending' as const },
  { id: 'b2', pet: 'Luna', owner: 'Sneha Patel', service: 'Groom & Spa Bath', time: 'Friday, 2:00 PM', status: 'confirmed' as const },
]

function BookingRow({ booking }: { booking: { id: string; pet: string; owner: string; service: string; time: string; status: 'pending' | 'confirmed' } }) {
  const statusColor = booking.status === 'pending' ? 'text-amber-600' : 'text-emerald-600'
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-border">
      <div className="flex-1">
        <p className="text-sm font-medium text-navy-900">{booking.pet}</p>
        <p className="text-xs text-foreground-muted">{booking.owner} · {booking.service}</p>
        <p className="text-xs text-foreground-muted">{booking.time}</p>
      </div>
      <span className={cn('text-xs font-medium', statusColor)}>{booking.status}</span>
    </div>
  )
}

const REVIEWS = [
  { id: 'r1', author: 'Aanya Sharma', pet: 'Milo · Golden Retriever', rating: 5, text: 'Excellent care and very thorough.' },
  { id: 'r2', author: 'Rahul Nair', pet: 'Leo · Labrador', rating: 5, text: 'Highly recommend Dr. Rao.' },
]

function ReviewRow({ review }: { review: { id: string; author: string; pet: string; rating: number; text: string } }) {
  return (
    <div className="space-y-2 pt-2 border-t border-border first:mt-0 first:border-0">
      <div className="flex items-center justify-between text-sm">
        <div>
          <p className="font-medium text-navy-900">{review.author}</p>
          <p className="text-xs text-foreground-muted">{review.pet}</p>
        </div>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} className={cn('h-4 w-4', n <= review.rating ? 'text-amber-500 fill-amber-500' : 'text-border')} />
          ))}
        </div>
      </div>
      <p className="text-sm text-foreground-muted">{review.text}</p>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
