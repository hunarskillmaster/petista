'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/toast'

const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({ email: '', password: '' })
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    const result = LoginSchema.safeParse(formData)
    if (!result.success) {
      const fieldErrors: { email?: string; password?: string } = {}
      result.error.errors.forEach((err) => {
        const path = err.path[0] as string
        fieldErrors[path as keyof typeof fieldErrors] = err.message
      })
      setErrors(fieldErrors)
      setIsLoading(false)
      return
    }

    try {
      const { mockSignIn } = await import('@/lib/data')
      const { error } = await mockSignIn(formData.email, formData.password)
      if (error) {
        toast({ title: 'Sign-in failed', description: error.message ?? 'Invalid credentials.', variant: 'warning' })
      } else {
        toast({ title: 'Welcome back', description: 'You have been signed in.', variant: 'success' })
        router.push('/dashboard')
      }
    } catch {
      toast({ title: 'Something went wrong', description: 'Please try again.', variant: 'warning' })
    } finally {
      setIsLoading(false)
    }
  }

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
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>
            Sign in to your shared PETISTA account. One account for pets and
            providers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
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
              <Label htmlFor="password">Password</Label>
              <div className="relative">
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
              <div className="flex justify-end">
                <Link href="/auth/forgot-password" className="text-xs text-blue-PRIMARY hover:underline">
                  Forgot password?
                </Link>
              </div>
            </div>
            <Button type="submit" className="w-full" isLoading={isLoading}>
              Sign in <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <p className="text-sm text-foreground-muted text-center">
            Don't have an account?{' '}
            <Link href="/auth/signup" className="font-medium text-blue-PRIMARY hover:underline">
              Create an account
            </Link>
          </p>
          <hr className="border-border" />
          <p className="text-xs text-foreground-muted text-center">
            Shared account — one login for pet owners and service providers.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

function PawPrintIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 18c2.2 0 4-1.8 4-4 0-1.3-0.7-2.5-1.5-3 1.4-0.8 3-0.8 4.4 0 0.8 0.5 1.5 1.7 1.5 3 0.5 1.4 2.1 3 4 3" />
    </svg>
  )
}
