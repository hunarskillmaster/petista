'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Star, PawPrint } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const TESTIMONIALS = [
  {
    name: 'Aanya Sharma',
    role: 'Pet parent, Mumbai',
    pet: 'Milo · Golden Retriever',
    text: "PETISTA made it so easy to track Milo's vaccinations and find a trusted vet nearby. Everything in one app.",
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dr. Rohan Mehta',
    role: 'Veterinarian, Pune',
    pet: 'Clinic · Paws & Claws',
    text: "As a provider, the workspace keeps my bookings and availability organised. The approval process gave me credibility with clients.",
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Sneha Patel',
    role: 'Pet parent, Delhi',
    pet: 'Luna · Ragdoll Cat',
    text: 'The health reminders are a lifesaver. I never miss Luna’s check-ups, and the community has been wonderful.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
]

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-ice-LIGHT">
      <SectionHeading title="What pet parents and providers say" subtitle="Testimonials" />
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <div className="rounded-2xl border border-border bg-white p-8 lg:p-10 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-5 w-5 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed mb-6">
                  “{t.text}”
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white overflow-hidden">
                    <img src={t.image} alt={t.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                    <p className="text-xs text-foreground-muted">{t.pet}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function CTA() {
  return (
    <Section id="cta">
      <div className="max-w-4xl mx-auto px-4">
        <div className="rounded-2xl border border-border bg-navy-900 p-10 lg:p-16 text-center shadow-card">
          <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight">
            Ready to simplify pet care?
          </h2>
          <p className="mt-4 text-slate-300 leading-relaxed max-w-xl mx-auto">
            Join thousands of pet owners and providers on PETISTA. One account,
            every pet, every service.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/auth/signup">
              <button className="rounded-lg bg-blue-PRIMARY px-8 py-3 text-sm font-semibold text-navy-900 hover:bg-blue-PRIMARY/90 transition-colors">
                Get started — it's free
              </button>
            </a>
            <a href="#how-it-works">
              <button className="rounded-lg border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors">
                Learn more
              </button>
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
