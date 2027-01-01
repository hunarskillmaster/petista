'use client'

import * as React from 'react'
import Link from 'next/link'
import { PawPrint, Mail, Phone, MapPin, Clock } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'For pet owners', href: '#pet-owner' },
  { label: 'For providers', href: '#service-provider' },
  { label: 'PETISTA AI', href: '#petista-ai' },
  { label: 'Community', href: '#community' },
  { label: 'Safety & trust', href: '#' },
]

const COMPANY_LINKS = [
  { label: 'About PETISTA', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'Press', href: '#' },
  { label: 'Partners', href: '#' },
]

const LEGAL_LINKS = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Cookie policy', href: '#' },
  { label: 'Community guidelines', href: '#' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-900 text-white pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-PRIMARY">
                <PawPrint className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">PETISTA</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              One unified platform for pet owners and pet-care providers —
              dogs, cats, birds, reptiles, fish, small mammals, amphibians
              and exotic pets.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-6">Platform</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {FOOTER_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-6">Company</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-6">Legal</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-6">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-slate-500 shrink-0" />
                <p className="text-sm leading-tight">Bandra West, Mumbai, Maharashtra 400050, India</p>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-slate-500" />
                <p className="text-sm">+91 22 4444 5555</p>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-slate-500" />
                <p className="text-sm">hello@petista.in</p>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                <p className="text-sm">Mon–Sat, 10:00 AM – 7:00 PM IST</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p className="leading-none">
            PETISTA AI is a pet-care information assistant and is not a
            replacement for veterinary diagnosis or emergency veterinary care.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">
              Twitter
            </Link>
            <Link href="#" className="hover:text-white">
              Instagram
            </Link>
            <Link href="#" className="hover:text-white">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
