'use client'

import * as React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, PawPrint, ShieldCheck, Clock, MapPin } from 'lucide-react'
import { Button, PetAccent } from '@/components/ui/button'
import { Section, SectionHeading, Reveal, BadgePill } from '@/components/sections/shared'

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 lg:pt-28 lg:pb-40 overflow-hidden">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <BadgePill className="max-w-fit">
                <PawPrint className="h-4 w-4" />
                All-in-one pet care for India
              </BadgePill>
              <h1 className="text-4xl md:text-6xl font-semibold text-navy-900 tracking-tight leading-[1.05]">
                Care for every kind of pet. In one place.
              </h1>
              <p className="text-lg md:text-xl text-foreground-muted leading-relaxed max-w-lg">
                PETISTA brings pet owners, veterinarians, groomers, trainers,
                walkers, sitters and pet-care providers together on a single
                unified platform. From dogs and cats to birds, reptiles, fish,
                small mammals, amphibians and exotics — every companion is
                welcome.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link href="/auth/signup" className="w-full sm:w-auto">
                  <Button size="lg" fullWidth>
                    Get started <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" fullWidth className="w-full sm:w-auto">
                  How PETISTA works
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center rounded-2xl shadow-card opacity-90" aria-hidden="true" />
              <div className="relative rounded-2xl border border-white/60 bg-white/20 backdrop-blur-md p-6 md:p-8 shadow-card">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/40 bg-white/10">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90">
                      <PawPrint className="h-4 w-4 text-navy-900" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">Milo · Golden Retriever</p>
                      <p className="text-xs text-navy-600">Next visit due in 14 days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/40 bg-white/10">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">Vaccination reminder</p>
                      <p className="text-xs text-navy-600">Rabies booster — Dr. Rao</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/40 bg-white/10">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90">
                      <MapPin className="h-4 w-4 text-blue-PRIMARY" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">Nearby groomer</p>
                      <p className="text-xs text-navy-600">Glamour Tails · 1.2 km away</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 flex items-end gap-2">
                <PetAccent className="text-blue-PRIMARY" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Trust band */}
      <div className="border-t border-border bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-PRIMARY" />
              <span className="text-sm font-medium text-navy-700">Verified providers</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-blue-PRIMARY" />
              <span className="text-sm font-medium text-navy-700">Real-time availability</span>
            </div>
            <div className="flex items-center gap-3">
              <PawPrint className="h-5 w-5 text-blue-PRIMARY" />
              <span className="text-sm font-medium text-navy-700">All species welcome</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
