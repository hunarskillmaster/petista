'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { PawPrint, Stethoscope, Calendar, HeartPulse, MapPin } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const OWNER_CAPABILITIES = [
  { title: 'Pet overview', description: 'All your pets in one place — species, breed, age and health at a glance.', icon: <PawPrint className="h-5 w-5" /> },
  { title: 'Upcoming reminders', description: 'Vaccinations, medications and check-ups, never missed.', icon: <Calendar className="h-5 w-5" /> },
  { title: 'Health information', description: 'Medical history, vaccination records and veterinary visit timeline.', icon: <Stethoscope className="h-5 w-5" /> },
  { title: 'Nearby services', description: 'Discover and book vetted vets, groomers, trainers and sitters nearby.', icon: <MapPin className="h-5 w-5" /> },
]

export function PetOwnerExperience() {
  return (
    <Section id="pet-owner">
      <SectionHeading
        title="Designed for pet owners"
        subtitle="Pet-owner experience"
      />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-navy-900">Everything your pet needs, one tap away</h3>
            <p className="text-foreground-muted leading-relaxed">
              From adding a new puppy to scheduling a cat's annual check-up,
              PETISTA keeps your pet's life organised. Switch to provider mode
              anytime from the same account.
            </p>
            <ul className="space-y-4 mt-6">
              {OWNER_CAPABILITIES.map((cap, i) => (
                <li key={cap.title} className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY text-xs font-semibold shrink-0">
                    {cap.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-900">{cap.title}</p>
                    <p className="text-xs text-foreground-muted">{cap.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573243886601-46f0754955b7?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center rounded-2xl shadow-card opacity-90" aria-hidden="true" />
            <div className="absolute -inset-2 rounded-2xl border border-white/40 bg-white/10 backdrop-blur" aria-hidden="true" />
            <div className="absolute bottom-8 left-8 flex items-center gap-3 px-4 py-2.5 rounded-xl border border-white/60 bg-white/90 backdrop-blur shadow-card">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-PRIMARY text-white">
                <PawPrint className="h-4 w-4" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-navy-900">Milo</p>
                <p className="text-xs text-navy-600">Golden Retriever · 3 yrs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

const PROVIDER_CAPABILITIES = [
  { title: 'Business overview', description: 'Bookings, revenue and customer activity at a glance.', icon: <HeartPulse className="h-5 w-5" /> },
  { title: 'Booking management', description: 'Confirm, reschedule or complete appointments with ease.', icon: <Calendar className="h-5 w-5" /> },
  { title: 'Availability', description: 'Set your working hours and service areas.', icon: <MapPin className="h-5 w-5" /> },
  { title: 'Reviews & settings', description: 'Build trust with reviews and manage your business profile.', icon: <PawPrint className="h-5 w-5" /> },
]

export function ServiceProviderExperience() {
  return (
    <Section id="service-provider" className="bg-ice-LIGHT">
      <SectionHeading title="Built for pet-care providers" subtitle="Service-provider experience" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1 hidden lg:block">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551084832-e1628e978353?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center rounded-2xl shadow-card opacity-90" aria-hidden="true" />
            <div className="absolute -inset-2 rounded-2xl border border-white/40 bg-white/10 backdrop-blur" aria-hidden="true" />
            <div className="absolute top-8 right-8 flex items-center gap-3 px-4 py-2.5 rounded-xl border border-white/60 bg-white/90 backdrop-blur shadow-card">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-PREMIUM text-navy-900">
                <HeartPulse className="h-4 w-4" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-navy-900">Paws & Claws Clinic</p>
                <p className="text-xs text-navy-600">12 bookings this week</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-navy-900">Run your pet-care business, your way</h3>
            <p className="text-foreground-muted leading-relaxed">
              Whether you're a veterinarian, groomer, trainer, sitter or dog
              walker, PETISTA gives you a professional workspace to manage
              bookings, availability and customers — as an approved provider
              role.
            </p>
            <ul className="space-y-4 mt-6">
              {PROVIDER_CAPABILITIES.map((cap, i) => (
                <li key={cap.title} className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-PREMIUM/15 text-amber-800 text-xs font-semibold shrink-0">
                    {cap.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-900">{cap.title}</p>
                    <p className="text-xs text-foreground-muted">{cap.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
