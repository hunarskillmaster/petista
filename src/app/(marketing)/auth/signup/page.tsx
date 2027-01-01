'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { Mail, Lock, Phone, User, ArrowRight, PawPrint } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/toast'

const SignupSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  role: z.enum(['owner', 'provider', 'both']),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export default function SignupPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [formData, setFormData] = React.useState<{
    fullName: string
    email: string
    phone: string
    password: string
    confirmPassword: string
    role: 'owner' | 'provider' | 'both'
  }>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'both',
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    const result = SignupSchema.safeParse(formData)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.errors.forEach((err) => {
        const path = err.path[0] as string
        fieldErrors[path] = err.message
      })
      setErrors(fieldErrors)
      setIsLoading(false)
      return
    }

    try {
      const { mockSignUp } = await import('@/lib/data')
      const { error } = await mockSignUp(formData.email, formData.password, formData.fullName)
      if (error) {
        toast({ title: 'Sign-up failed', description: error.message ?? 'Could not create account.', variant: 'warning' })
      } else {
        toast({ title: 'Account created', description: 'Welcome to PETISTA.', variant: 'success' })
        router.push('/auth/onboarding')
      }
    } catch {
      toast({ title: 'Something went wrong', description: 'Please try again.', variant: 'warning' })
    } finally {
      setIsLoading(false)
    }
  }

  const ROLES = [
    { value: 'owner' as const, label: 'Pet owner', icon: <PawPrint className="h-4 w-4" /> },
    { value: 'provider' as const, label: 'Service provider', icon: <Phone className="h-4 w-4" /> },
    { value: 'both' as const, label: 'Owner & provider', icon: <User className="h-4 w-4" /> },
  ]

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-ice-LIGHT px-4">
      <Card className="w-full max-w-md shadow-card">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-PRIMARY">
              <PawPrintIcon className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-navy-900 tracking-tight">PETISTA</span>
          </div>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>
            One shared account for pets and providers. You can switch roles
            anytime.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Aanya Sharma"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                error={errors.fullName}
                leftIcon={<User className="h-4 w-4" />}
              />
              {errors.fullName && <p className="text-xs text-red-600">{errors.fullName}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.in"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={errors.email}
                leftIcon={<Mail className="h-4 w-4" />}
              />
              {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                error={errors.phone}
                leftIcon={<Phone className="h-4 w-4" />}
              />
              {errors.phone && <p className="text-xs text-red-600">{errors.phone}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={errors.password}
                leftIcon={<Lock className="h-4 w-4" />}
              />
              {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                error={errors.confirmPassword}
                leftIcon={<Lock className="h-4 w-4" />}
              />
              {errors.confirmPassword && <p className="text-xs text-red-600">{errors.confirmPassword}</p>}
            </div>
            <div className="space-y-1">
              <Label>I primarily want to use PETISTA as</Label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: r.value })}
                    className={cn(
                      'flex flex-col items-center gap-1.5 px-2 py-3 rounded-lg border text-sm font-medium transition-colors',
                      formData.role === r.value
                        ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY'
                        : 'border-border text-foreground-muted hover:bg-ice-LIGHT hover:text-navy-900',
                    )}
                  >
                    {r.icon}
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
              {errors.role && <p className="text-xs text-red-600 mt-1">{errors.role}</p>}
            </div>
            <Button type="submit" className="w-full" isLoading={isLoading}>
              Create account <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-center">
          <p className="text-sm text-foreground-muted">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-medium text-blue-PRIMARY hover:underline">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

function PawPrintIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 18c2.2 0 4-1.8 4-4 0-1.3-0.7-2.5-1.5-3 1.4-0.8 3-0.8 4.4 0 0.8 0.5 1.5 1.7 1.5 3 0.5 1.4 2.1 3 4 3" />
    </svg>
  )
}
