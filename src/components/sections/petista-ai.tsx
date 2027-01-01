'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, PawPrint, ShieldAlert, Sparkles } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '@/components/sections/shared'

const SUGGESTIONS = [
  'What can I feed my Golden Retriever puppy?',
  'Is my cat’s vomiting serious?',
  'How often should I groom a Ragdoll?',
  'Budgie not eating — what should I do?',
]

export function PetistaAI() {
  return (
    <Section id="petista-ai">
      <SectionHeading title="PETISTA AI" subtitle="Your pet-care assistant" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-navy-900">Instant answers, in context</h3>
            <p className="text-foreground-muted leading-relaxed">
              Ask PETISTA AI about everyday pet care — feeding, grooming,
              behaviour and wellness — with your pet's profile in context.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  className="flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy-700 hover:bg-ice-LIGHT hover:text-navy-900 transition-colors"
                >
                  <Sparkles className="h-4 w-4" />
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-2xl border border-border bg-white shadow-card overflow-hidden">
              {/* chat header */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-ice-LIGHT">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-PRIMARY text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-900">PETISTA AI</p>
                  <p className="text-xs text-foreground-muted">Pet-context assistant</p>
                </div>
              </div>
              {/* messages */}
              <div className="p-4 space-y-4 h-64 overflow-y-auto">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-PREMIUM/20 text-amber-800 shrink-0">
                    <PawPrint className="h-4 w-4" />
                  </div>
                  <div className="rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-navy-700 max-w-[80%]">
                    Hi! How's Milo doing today? I can help with care questions based on his profile.
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <div className="rounded-xl bg-blue-PRIMARY px-4 py-2.5 text-sm text-white max-w-[80%]">
                    What's a good feeding schedule for a 3-year-old Golden Retriever?
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-PREMIUM/20 text-amber-800 shrink-0">
                    <PawPrint className="h-4 w-4" />
                  </div>
                  <div className="rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-navy-700 max-w-[80%]">
                    Adult dogs typically do well with two meals a day — morning
                    and evening. Adjust portions based on Milo's weight and
                    activity level. Want a portion guide?
                  </div>
                </div>
              </div>
              {/* input */}
              <div className="px-4 py-3 border-t border-border bg-white">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ask about your pet's care…"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-white text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50"
                  />
                  <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted h-4 w-4" />
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 px-4 py-6">
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
                <p className="text-xs text-foreground-muted">
                  PETISTA AI is an information assistant, not a replacement for
                  veterinary diagnosis or emergency veterinary care. In an
                  emergency, contact a vet immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
