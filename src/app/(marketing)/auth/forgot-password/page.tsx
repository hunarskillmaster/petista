'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { Mail, ArrowLeft, ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/toast'

const ForgotSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export default function ForgotPasswordPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({ email: '' })
  const [errors, setErrors] = React.useState<{ email?: string }>({})
  const [sent, setSent] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})
    const result = ForgotSchema.safeParse(formData)
    if (!result.success) {
      result.error.errors.forEach((err) => {
        const path = err.path[0] as string
        setErrors((prev) => ({ ...prev, [path]: err.message }))
      })
      setIsLoading(false)
      return
    }
    // Backend boundary: mock only — NOT connected to Supabase.
    await new Promise((r) => setTimeout(r, 700))
    setIsLoading(false)
    setSent(true)
    toast({ title: 'Reset link sent', description: 'Check your inbox.', variant: 'success' })
  }

  if (sent) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-ice-LIGHT px-4">
        <Card className="w-full max-w-md shadow-card text-center">
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto mb-4">
              <ArrowRight className="h-5 w-5" />
            </div>
            <CardTitle className="text-xl">Check your inbox</CardTitle>
            <CardDescription>
              We’ve sent a password reset link to {formData.email}.
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-6">
            <Link href="/auth/login" className="text-sm font-medium text-blue-PRIMARY hover:underline">
              Back to sign in
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-ice-LIGHT px-4">
      <Card className="w-full max-w-md shadow-card">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Link href="/auth/login" className="p-2 hover:bg-ice-LIGHT rounded-lg">
              <ArrowLeft className="h-5 w-5 text-navy-700" />
            </Link>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-PRIMARY">
              <Mail className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-navy-900 tracking-tight">PETISTA</span>
          </div>
          <CardTitle className="text-2xl">Forgot password</CardTitle>
          <CardDescription>
            Enter your email and we’ll send a link to reset your password.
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
            <Button type="submit" className="w-full" isLoading={isLoading}>
              Send reset link
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-center">
          <p className="text-sm text-foreground-muted">
            Remember your password?{' '}
            <Link href="/auth/login" className="font-medium text-blue-PRIMARY hover:underline">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
