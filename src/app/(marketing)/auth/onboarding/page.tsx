'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, PawPrint, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'

const STEPS = [
  { label: 'Welcome', done: true },
  { label: 'Add your first pet', done: false },
  { label: 'Set preferences', done: false },
  { label: 'Finish', done: false },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = React.useState(0)
  const [petName, setPetName] = React.useState('')
  const [species, setSpecies] = React.useState('')

  const SPECIES = [
    'Dog', 'Cat', 'Bird', 'Reptile', 'Fish', 'Small mammal', 'Amphibian', 'Other',
  ]

  const isLast = step === STEPS.length - 1

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-ice-LIGHT px-4">
      <Card className="w-full max-w-md shadow-card">
        <CardHeader>
          <div className="flex items-center gap-2 mb-6">
            {STEPS.map((s, i) => (
              <React.Fragment key={s.label}>
                <div
                  className={cn(
                    'h-2 w-2 rounded-full transition-colors',
                    i < step ? 'bg-blue-PRIMARY' : i === step ? 'bg-blue-PRIMARY' : 'bg-border',
                  )}
                />
                {i < STEPS.length - 1 && (
                  <div className="h-[1px] flex-1">
                    <div className={cn('h-full w-full', i < step ? 'bg-blue-PRIMARY' : 'bg-border')} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          <CardTitle className="text-xl">
            {step === 0 ? 'Welcome to PETISTA' : step === 1 ? 'Add your first pet' : 'Almost done'}
          </CardTitle>
          <CardDescription>
            {step === 0
              ? 'Let’s get you set up in under a minute.'
              : step === 1
                ? "Tell us about your pet. You can add more later."
                : 'You’re all set.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 0 && (
            <div className="space-y-4">
              <p className="text-sm text-foreground-muted">
                Your PETISTA account is shared — you can be a pet owner, a
                service provider, or both. Switch roles anytime from the
                dashboard.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Badge variant="default">Pet owner</Badge>
                <Badge variant="default">Service provider</Badge>
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <Label htmlFor="petName">Pet’s name</Label>
                <Input
                  id="petName"
                  placeholder="Milo"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Species</Label>
                <div className="flex flex-wrap gap-2">
                  {SPECIES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSpecies(s)}
                      className={cn(
                        'px-3 py-1.5 rounded-md text-sm border transition-colors',
                        species === s
                          ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY font-medium'
                          : 'border-border bg-white text-foreground-muted hover:bg-ice-LIGHT',
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-foreground-muted">
                You can add health records, vaccinations and reminders anytime
                from your pet's profile.
              </p>
            </div>
          )}
          {isLast && (
            <div className="text-center py-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY mx-auto mb-4">
                <PawPrint className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-navy-900">You’re ready to go!</p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep(step - 1)} size="sm">
              Back
            </Button>
          )}
          {isLast ? (
            <Button onClick={() => router.push('/dashboard')}>
              Finish <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={() => setStep(step + 1)}>
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
