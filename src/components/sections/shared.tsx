'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ArrowRight, PawPrint } from 'lucide-react'
import { motion } from 'framer-motion'

export interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative py-20 lg:py-28', className)}
    >
      {children}
    </section>
  )
}

export interface SectionHeadingProps {
  title: string
  subtitle?: string
  className?: string
  center?: boolean
}

export function SectionHeading({
  title,
  subtitle,
  className,
  center = true,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl mx-auto text-center space-y-4 mb-16 lg:mb-24',
        center && 'text-center',
        className,
      )}
    >
      {subtitle && (
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-ice-LIGHT px-3 py-1 text-xs font-medium text-blue-PRIMARY/90 uppercase tracking-wider">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-navy-900 tracking-tight leading-tight">
        {title}
      </h2>
    </div>
  )
}

export interface RevealProps {
  children: React.ReactNode
  delay?: number
}

export function Reveal({ children, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={cn('opacity-0', delay === 0 ? 'opacity-100' : '')}
    >
      {children}
    </motion.div>
  )
}

export interface BadgePillProps {
  children: React.ReactNode
  className?: string
}

export function BadgePill({ children, className }: BadgePillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-navy-700 shadow-soft',
        className,
      )}
    >
      {children}
    </span>
  )
}
