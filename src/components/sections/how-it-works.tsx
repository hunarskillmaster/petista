'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { PawPrint, Stethoscope, Calendar, ShoppingBag, MessageCircle } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const STEPS = [
  {
    number: '01',
    title: 'Create your shared account',
    description: 'One account for every pet and every role — owner, provider, or both.',
  },
  {
    number: '02',
    title: 'Add your pets',
    description: 'Build profiles for dogs, cats, birds, reptiles, fish, small mammals, amphibians and exotics.',
  },
  {
    number: '03',
    title: 'Track health & reminders',
    description: 'Log vaccinations, medications and veterinary visits. Get smart health reminders.',
  },
  {
    number: '04',
    title: 'Book a provider',
    description: 'Search, filter and book vetted pet-care professionals near you.',
  },
  {
    number: '05',
    title: 'Connect with the community',
    description: 'Join groups, arrange playdates, and discover adoption opportunities.',
  },
]

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading title="How PETISTA works" subtitle="Simple by design" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.06}>
              <div className="relative rounded-2xl border border-border bg-white p-8 lg:p-10 shadow-soft">
                <div className="absolute -top-4 left-6 flex items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-navy-900 font-bold text-sm shadow-sm">
                  {step.number}
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-PRIMARY/10 text-blue-PRIMARY mb-6 mt-4">
                  {i === 0 ? <PawPrint className="h-6 w-6" /> : i === 1 ? <Stethoscope className="h-6 w-6" /> : i === 2 ? <Calendar className="h-6 w-6" /> : i === 3 ? <ShoppingBag className="h-6 w-6" /> : <PawPrint className="h-6 w-6" />}
                </div>
                <h3 className="text-lg font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
