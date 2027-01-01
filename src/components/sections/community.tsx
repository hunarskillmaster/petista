'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Users, PawPrint, MapPin, Heart, MessageCircle } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const COMMUNITY_HUBS = [
  { title: 'Pet-owner community', description: 'Posts, discussions and advice from fellow owners.', icon: <Users className="h-5 w-5" /> },
  { title: 'Playdates', description: 'Arrange meet-ups so pets can socialise safely.', icon: <PawPrint className="h-5 w-5" /> },
  { title: 'Lost & found', description: 'Report and locate missing pets in your area.', icon: <MapPin className="h-5 w-5" /> },
  { title: 'Adoption discovery', description: 'Find pets looking for loving homes.', icon: <Heart className="h-5 w-5" /> },
]

export function Community() {
  return (
    <Section id="community">
      <SectionHeading title="A community for every pet parent" subtitle="Community & discovery" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMUNITY_HUBS.map((hub, i) => (
            <Reveal key={hub.title} delay={i * 0.05}>
              <div className="group relative rounded-xl border border-border bg-white p-6 hover:shadow-card transition-all duration-300">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg mb-4 bg-blue-PRIMARY/10 text-blue-PRIMARY group-hover:scale-110 transition-transform duration-300">
                  {hub.icon}
                </div>
                <h4 className="text-lg font-semibold text-navy-900">{hub.title}</h4>
                <p className="mt-2 text-sm text-foreground-muted leading-relaxed">
                  {hub.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs text-foreground-muted">
                  <MessageCircle className="h-4 w-4" />
                  <span>Join the conversation</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex items-center justify-between gap-8 rounded-2xl border border-border bg-navy-900 p-8 text-white">
          <div>
            <h3 className="text-xl font-semibold">Ready to connect?</h3>
            <p className="text-slate-300 mt-1">Join thousands of pet owners across India.</p>
          </div>
          <button className="rounded-lg bg-blue-PRIMARY px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-blue-PRIMARY/90 transition-colors">
            Join community
          </button>
        </div>
      </div>
    </Section>
  )
}
