'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { PawPrint, Stethoscope, Calendar, ShoppingBag, Users, ShieldCheck, MessageCircle } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const FEATURES = [
  {
    title: 'Unified pet profiles',
    description: 'Add every pet — dogs, cats, birds, reptiles, fish, small mammals, amphibians and exotics — under one shared account.',
    icon: <PawPrint className="h-5 w-5" />,
  },
  {
    title: 'Health & vaccination tracking',
    description: 'Medical history, vaccination records, medication schedules and veterinary visit reminders in one timeline.',
    icon: <Stethoscope className="h-5 w-5" />,
  },
  {
    title: 'Smart reminders',
    description: 'Never miss a vaccine, deworming or check-up. Health reminders keep every pet on schedule.',
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    title: 'Service marketplace',
    description: 'Discover and book veterinarians, groomers, trainers, sitters and dog walkers near you.',
    icon: <ShoppingBag className="h-5 w-5" />,
  },
  {
    title: 'Provider workspace',
    description: 'Approved providers manage bookings, availability, customers and reviews from one dashboard.',
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: 'PETISTA AI assistant',
    description: 'Pet-context aware answers for everyday care questions — clearly not a substitute for emergency veterinary care.',
    icon: <MessageCircle className="h-5 w-5" />,
  },
  {
    title: 'Community & discovery',
    description: 'Posts, groups, playdates, lost-and-found and adoption discovery for pet owners.',
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: 'Role switching',
    description: 'Be both a pet owner and a service provider. Switch roles seamlessly from one account.',
    icon: <PawPrint className="h-5 w-5" />,
  },
]

export function CoreFeatures() {
  return (
    <Section id="core-features" className="bg-ice-LIGHT">
      <SectionHeading title="Everything you need, in one place" subtitle="Core features" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group relative rounded-xl border border-border bg-white p-6 hover:shadow-card transition-all duration-300"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-4 {feature.icon.props?.className ? '' : ''} bg-blue-PRIMARY/10 text-blue-PRIMARY group-hover:bg-blue-PRIMARY group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-lg font-semibold text-navy-900">{feature.title}</h4>
              <p className="mt-2 text-sm text-foreground-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
