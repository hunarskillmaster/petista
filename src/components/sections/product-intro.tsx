'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { PawPrint, Stethoscope, HeartPulse, Users } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const SPECIES = [
  { label: 'Dogs', icon: <PawPrint className="h-5 w-5" />, color: 'bg-blue-PRIMARY/10 text-blue-PRIMARY/90' },
  { label: 'Cats', icon: <PawPrint className="h-5 w-5" />, color: 'bg-blue-PRIMARY/10 text-blue-PRIMARY/90' },
  { label: 'Birds', icon: <PawPrint className="h-5 w-5" />, color: 'bg-gold-PREMIUM/15 text-amber-800' },
  { label: 'Reptiles', icon: <Stethoscope className="h-5 w-5" />, color: 'bg-blue-PRIMARY/10 text-blue-PRIMARY/90' },
  { label: 'Fish', icon: <HeartPulse className="h-5 w-5" />, color: 'bg-blue-PRIMARY/10 text-blue-PRIMARY/90' },
  { label: 'Small mammals', icon: <PawPrint className="h-5 w-5" />, color: 'bg-blue-PRIMARY/10 text-blue-PRIMARY/90' },
  { label: 'Amphibians', icon: <PawPrint className="h-5 w-5" />, color: 'bg-gold-PREMIUM/15 text-amber-800' },
  { label: 'Exotic pets', icon: <Users className="h-5 w-5" />, color: 'bg-blue-PRIMARY/10 text-blue-PRIMARY/90' },
]

export function ProductIntroduction() {
  return (
    <Section id="product-introduction">
      <SectionHeading
        title="One platform, every companion"
        subtitle="Product introduction"
      />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {SPECIES.map((species, i) => (
            <Reveal key={species.label} delay={i * 0.05}>
              <div className="group relative rounded-xl border border-border bg-white p-8 text-center hover:shadow-card transition-all duration-300">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl {species.color} group-hover:scale-110 transition-transform duration-300">
                  {species.icon}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-navy-900">{species.label}</h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  Dedicated profiles, health records and reminders tailored to
                  each species.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-navy-900">Built around the pet, not the paperwork</h3>
            <p className="text-foreground-muted leading-relaxed">
              PETISTA unifies everything a pet owner needs — profiles, health
              records, reminders, marketplace discovery and community — into a
              single shared account. No juggling separate apps for each pet or
              each service.
            </p>
            <ul className="space-y-4 mt-4">
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY text-xs font-semibold">✓</span>
                <span className="text-sm text-navy-700">One shared account for owners and providers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY text-xs font-semibold">✓</span>
                <span className="text-sm text-navy-700">Health, vaccination and medication tracking</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY text-xs font-semibold">✓</span>
                <span className="text-sm text-navy-700">Unified service marketplace with real-time booking</span>
              </li>
            </ul>
          </div>
          <div className="hidden lg:flex items-end">
            <div className="relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548234112-64090d59503b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center rounded-2xl shadow-card opacity-90" aria-hidden="true" />
              <div className="absolute -inset-2 rounded-2xl border border-white/40 bg-white/10 backdrop-blur" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
