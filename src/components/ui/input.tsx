'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, leftIcon, id, ...props }, ref) => {
    const inputId = id || React.useId()
    return (
      <div className="w-full space-y-1">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-navy-900 mb-1"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted pointer-events-none">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'block w-full rounded-md border border-border bg-white text-navy-900',
              'placeholder:text-foreground-muted',
              'focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50 focus:border-transparent',
              'disabled:bg-ice-LIGHT disabled:text-foreground-muted',
              'pl-9',
              'pr-3 py-2.5 text-base transition-colors',
              error && 'border-red-500 focus:ring-red-500/50',
              !error && leftIcon && 'pl-10',
              className,
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
        {!error && helperText && (
          <p className="text-sm text-foreground-muted">{helperText}</p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  rows?: number
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, rows = 4, ...props }, ref) => {
    const textareaId = id || React.useId()
    return (
      <div className="w-full space-y-1">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-navy-900 mb-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={cn(
            'block w-full rounded-md border border-border bg-white text-navy-900',
            'placeholder:text-foreground-muted',
            'focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50 focus:border-transparent',
            'disabled:bg-ice-LIGHT disabled:text-foreground-muted',
            'pr-3 py-2.5 text-base transition-colors',
            error && 'border-red-500 focus:ring-red-500/50',
            className,
          )}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
        {!error && helperText && (
          <p className="text-sm text-foreground-muted">{helperText}</p>
        )}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'
