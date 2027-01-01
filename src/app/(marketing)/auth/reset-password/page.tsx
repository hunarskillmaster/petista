'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { Lock, ArrowLeft, ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/toast'

const ResetSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export default function ResetPasswordPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({ password: '', confirmPassword: '' })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [done, setDone] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})
    const result = ResetSchema.safeParse(formData)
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
    setDone(true)
    toast({ title: 'Password reset', description: 'You can now sign in.', variant: 'success' })
  }

  if (done) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-ice-LIGHT px-4">
        <Card className="w-full max-w-md shadow-card text-center">
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto mb-4">
              <ArrowRight className="h-5 w-5" />
            </div>
            <CardTitle className="text-xl">Password updated</CardTitle>
            <CardDescription>
              Your password has been reset successfully.
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-6">
            <Link href="/auth/login" className="text-sm font-medium text-blue-PRIMARY hover:underline">
              Sign in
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
              <Lock className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-navy-900 tracking-tight">PETISTA</span>
          </div>
          <CardTitle className="text-2xl">Reset password</CardTitle>
          <CardDescription>
            Choose a new password for your PETISTA account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <Label htmlFor="password">New password</Label>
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
              <Label htmlFor="confirmPassword">Confirm new password</Label>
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
            <Button type="submit" className="w-full" isLoading={isLoading}>
              Reset password
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-center">
          <p className="text-sm text-foreground-muted">
            Already have a password?{' '}
            <Link href="/auth/login" className="font-medium text-blue-PRIMARY hover:underline">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
