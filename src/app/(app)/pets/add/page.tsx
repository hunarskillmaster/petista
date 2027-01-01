'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, PawPrint, Stethoscope, Calendar, Image as ImageIcon, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'

type Species = {
  value: string
  label: string
  icon: React.ElementType
}

const SPECIES: Species[] = [
  { value: 'dog', label: 'Dog', icon: PawPrint },
  { value: 'cat', label: 'Cat', icon: PawPrint },
  { value: 'bird', label: 'Bird', icon: Stethoscope },
  { value: 'reptile', label: 'Reptile', icon: Stethoscope },
  { value: 'fish', label: 'Fish', icon: Stethoscope },
  { value: 'small-mammal', label: 'Small mammal', icon: PawPrint },
  { value: 'amphibian', label: 'Amphibian', icon: Stethoscope },
  { value: 'other', label: 'Other / exotic', icon: PawPrint },
]

const SEX_OPTIONS: { value: string; label: string; icon?: React.ElementType }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
]

export default function AddPetPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [species, setSpecies] = React.useState<string>('')
  const [breed, setBreed] = React.useState('')
  const [name, setName] = React.useState('')
  const [sex, setSex] = React.useState<string>('')
  const [dob, setDob] = React.useState('')
  const [weight, setWeight] = React.useState('')
  const [notes, setNotes] = React.useState('')
  const [avatarUrl, setAvatarUrl] = React.useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !species) {
      toast({ title: 'Missing info', description: 'Please enter your pet’s name and species.', variant: 'warning' })
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({ title: 'Pet added', description: `${name} has been added to your account.`, variant: 'success' })
      router.push('/pets')
    }, 700)
  }

  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/pets" className="p-2 hover:bg-ice-LIGHT rounded-lg">
          <ArrowLeft className="h-5 w-5 text-navy-700" />
        </Link>
        <h1 className="text-2xl font-semibold text-navy-900">Add a new pet</h1>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pet details</CardTitle>
          <CardDescription>
            Add your pet’s profile. Health records, vaccinations and activity
            history can be added later from the pet’s page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Photo */}
          <div className="space-y-3">
            <Label>Pet photo</Label>
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  'relative h-32 w-32 rounded-xl border border-border bg-ice-LIGHT overflow-hidden',
                  avatarUrl ? 'border-transparent' : '',
                )}
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <ImageIcon className="h-6 w-6 text-foreground-muted" />
                  </div>
                )}
                <label className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-blue-PRIMARY text-white shadow-card cursor-pointer">
                  <Plus className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) setAvatarUrl(URL.createObjectURL(file))
                    }}
                  />
                </label>
              </div>
              <p className="text-xs text-foreground-muted">
                High-quality photo helps providers recognise your pet.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <Label htmlFor="name">Pet’s name</Label>
              <Input
                id="name"
                placeholder="Milo"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Species</Label>
              <div className="flex wrap gap-2">
                {SPECIES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setSpecies(s.value)}
                    className={cn(
                      'px-3 py-1.5 rounded-md text-sm border font-medium transition-colors',
                      species === s.value
                        ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY'
                        : 'border-border bg-white text-foreground-muted hover:bg-ice-LIGHT',
                    )}
                  >
                    <s.icon className="h-3.5 w-3.5 mr-1.5" />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <Label htmlFor="breed">Breed (optional)</Label>
              <Input id="breed" placeholder="e.g. Golden Retriever" value={breed} onChange={(e) => setBreed(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="sex">Sex</Label>
              <div className="flex gap-2">
                {SEX_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setSex(o.value)}
                    className={cn(
                      'flex-1 py-1.5 rounded-md text-sm border font-medium transition-colors',
                      sex === o.value
                        ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY'
                        : 'border-border bg-white text-foreground-muted hover:bg-ice-LIGHT',
                    )}
                  >
                    {o.icon && <o.icon className="h-3.5 w-3.5 mr-1.5" />}
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <Label htmlFor="dob">Date of birth</Label>
              <Input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="weight">Weight (optional)</Label>
              <Input id="weight" placeholder="e.g. 28 kg" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              rows={3}
              placeholder="Allergies, habits, favourite toys, anything useful for sitters and vets…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" className="w-auto" isLoading={isLoading} onClick={handleSubmit}>
            Save pet <PawPrint className="h-4 w-4 ml-1" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
