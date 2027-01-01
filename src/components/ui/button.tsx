'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Plus } from 'lucide-react'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'premium'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className, variant = 'primary', size = 'md', isLoading, children, leftIcon, rightIcon, fullWidth, disabled, ...props }, ref) => {
  const variants = {
    primary: 'bg-blue-PRIMARY text-navy-900 hover:bg-blue-PRIMARY/90 active:bg-blue-PRIMARY/80 shadow-sm transition-colors disabled:opacity-60 disabled:pointer-events-none',
    secondary: 'bg-navy-900 text-white hover:bg-navy-800 active:bg-navy-700 shadow-sm transition-colors disabled:opacity-60 disabled:pointer-events-none',
    ghost: 'bg-transparent text-navy-900 hover:bg-ice-LIGHT active:bg-navy-900/05 transition-colors disabled:opacity-60 disabled:pointer-events-none',
    outline: 'border border-border bg-white text-navy-900 hover:bg-ice-LIGHT hover:border-navy-700 active:bg-navy-900/05 transition-colors disabled:opacity-60 disabled:pointer-events-none',
    premium: 'bg-gold-PREMIUM text-navy-900 hover:bg-cb6f4f shadow-sm transition-colors disabled:opacity-60 disabled:pointer-events-none',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200',
        'border-transparent',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        disabled && 'opacity-60 pointer-events-none',
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : leftIcon ? (
        React.cloneElement(leftIcon as React.ReactElement<{ className?: string }>, {
          className: cn('h-4 w-4', (leftIcon as React.ReactElement<{ className?: string }>).props.className),
        })
      ) : null}
      {children}
      {rightIcon ? (
        React.cloneElement(rightIcon as React.ReactElement<{ className?: string }>, {
          className: cn('h-4 w-4', (rightIcon as React.ReactElement<{ className?: string }>).props.className),
        })
      ) : null}
    </button>
  )
})

Button.displayName = 'Button'

/* Small animated pet accent — used sparingly near primary CTAs */
export function PetAccent({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-5 w-5 shrink-0 animate-pet-bounce', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 10h.01M15 10h.01" />
      <path d="M10 14a3 3 0 00-3 3h6a3 3 0 00-3-3z" />
      <path d="M7 20v-4a2 2 0 012-2h6a2 2 0 012 2v4" />
      <path d="M13 14h-2" />
      <path d="M9 16h.01" />
    </svg>
  )
}
