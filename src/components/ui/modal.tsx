'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children?: React.ReactNode
  closeLabel?: string
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  closeLabel = 'Close',
}: ModalProps) {
  const handleKeyDown = React.useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    },
    [onOpenChange],
  )

  React.useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, handleKeyDown])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      {/* Panel */}
      <div
        className="relative w-full max-w-lg mx-4 bg-white rounded-xl border border-border shadow-float p-6 animate-in"
        style={{
          animationDuration: '250ms',
          animationTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          animationName: 'fade-in-up',
        }}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          {title && (
            <div>
              <h2 className="text-xl font-semibold text-navy-900">{title}</h2>
              {description && (
                <p className="text-sm text-foreground-muted mt-1">
                  {description}
                </p>
              )}
            </div>
          )}
          <button
            onClick={() => onOpenChange(false)}
            aria-label={closeLabel}
            className="rounded-md p-2 text-foreground-muted hover:bg-ice-LIGHT hover:text-navy-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="pt-2">{children}</div>
      </div>
    </div>
  )
}

interface SkeletonProps {
  className?: string
  height?: number | string
  width?: number | string
}

export function Skeleton({
  className,
  height,
  width = '100%',
}: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-border',
        height ? `h-[${typeof height === 'number' ? height + 'px' : height}]` : 'h-8',
        width === '100%' ? 'w-full' : `w-[${typeof width === 'number' ? width + 'px' : width}]`,
        className,
      )}
    />
  )
}

interface EmptyStateProps {
  title: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-ice-LIGHT border border-border">
        {icon ?? (
          <svg className="h-8 w-8 text-foreground-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        )}
      </div>
      <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-foreground-muted max-w-xs">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}


