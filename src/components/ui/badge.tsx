'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'outline'
  children?: React.ReactNode
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'bg-navy-900 text-white',
      secondary: 'bg-ice-LIGHT text-navy-700 border border-border',
      success: 'bg-blue-PRIMARY/10 text-blue-PRIMARY border border-blue-PRIMARY/20',
      warning: 'bg-gold-PREMIUM/15 text-amber-800 border border-gold-PREMIUM/30',
      outline: 'border border-border text-foreground-muted bg-transparent',
    }
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider transition-colors',
          variants[variant],
          className,
        )}
        {...props}
      >
        {children}
      </span>
    )
  },
)

Badge.displayName = 'Badge'

export interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  fallback?: React.ReactNode
}

export const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  ({ className, src, alt, size = 'md', fallback, ...props }, ref) => {
    const sizes = {
      sm: 'w-6 h-6 text-xs',
      md: 'w-8 h-8 text-sm',
      lg: 'w-10 h-10 text-base',
      xl: 'w-12 h-12 text-lg',
    }
    return (
      <span
        className={cn(
          'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-ice-LIGHT',
          sizes[size],
          className,
        )}
      >
        {src ? (
          <img
            ref={ref}
            src={src}
            alt={alt ?? 'Avatar'}
            className="w-full h-full object-cover"
            {...props}
          />
        ) : (
          fallback ?? (
            <span className="text-foreground-muted font-medium">
              {src?.charAt(0) ?? '?'}
            </span>
          )
        )}
      </span>
    )
  },
)

Avatar.displayName = 'Avatar'

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical'
  children?: React.ReactNode
}

export const Separator = React.forwardRef<HTMLHRElement, SeparatorProps>(
  ({ className, orientation = 'horizontal', children, ...props }, ref) => (
    <hr
      ref={ref}
      className={cn(
        'flex w-full items-center border-t border-border',
        orientation === 'vertical' && 'h-full w-px border-t-0 border-l',
        className,
      )}
      {...props}
    >
      {children}
    </hr>
  ),
)

Separator.displayName = 'Separator'

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        'text-blue-PRIMARY font-medium transition-colors hover:underline hover:text-blue-PRIMARY/90',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  ),
)

Link.displayName = 'Link'
