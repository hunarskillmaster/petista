'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, PawPrint, Stethoscope, Calendar, Image as ImageIcon, Plus, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/input'
import { Modal } from '@/components/ui/modal'
import { useToast } from '@/components/ui/toast'

type Species = { value: string; label: string; icon: React.ElementType }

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

export default async function EditPetPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const [species, setSpecies] = React.useState<string>('')
  const [breed, setBreed] = React.useState<string>('')
  const [name, setName] = React.useState<string>('')
  const [sex, setSex] = React.useState<string>('')
  const [dob, setDob] = React.useState<string>('')
  const [weight, setWeight] = React.useState<string>('')
  const [notes, setNotes] = React.useState<string>('')
  const [avatarUrl, setAvatarUrl] = React.useState<string>('')

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !species) {
      toast({ title: 'Missing info', description: "Please enter your pet's name and species.", variant: 'warning' })
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({ title: 'Pet updated', description: `${name}’s profile has been updated.`, variant: 'success' })
      router.push('/pets')
    }, 700)
  }

  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/pets" className="p-2 hover:bg-ice-LIGHT rounded-lg">
          <ArrowLeft className="h-5 w-5 text-navy-700" />
        </Link>
        <h1 className="text-2xl font-semibold text-navy-900">Edit pet</h1>
      </div>

      <Modal open={deleteOpen} onOpenChange={setDeleteOpen} title="Delete pet?" description="This cannot be undone. Health records and activity history will be removed.">
        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
          <Button
            variant="outline"
            onClick={() => {
              setDeleteOpen(false)
              toast({ title: 'Prototype', description: 'Pet deletion requires backend integration.', variant: 'info' })
            }}
            className="ml-2 text-red-600 hover:bg-red-50"
          >
            Delete pet
          </Button>
        </div>
      </Modal>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pet details</CardTitle>
          <CardDescription>
            Update your pet’s profile. Health records and activity history can
            be managed from the pet’s page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
                  <input type="file" accept="image/*" className="sr-only" />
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
              <Input id="name" placeholder="Milo" value={name} onChange={(e) => setName(e.target.value)} />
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
              <Label>Sex</Label>
              <div className="flex gap-2">
                {['male', 'female', 'prefer-not-to-say'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSex(v)}
                    className={cn(
                      'flex-1 py-1.5 rounded-md text-sm border font-medium transition-colors',
                      sex === v
                        ? 'border-blue-PRIMARY bg-blue-PRIMARY/10 text-blue-PRIMARY'
                        : 'border-border bg-white text-foreground-muted hover:bg-ice-LIGHT',
                    )}
                  >
                    {v}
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
            <Textarea id="notes" rows={3} placeholder="Add notes…" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4 mr-1" /> Delete pet
          </Button>
          <div className="flex-1" />
          <Button onClick={handleSave} disabled={isLoading} className="w-auto">
            {isLoading ? 'Saving…' : 'Save changes'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
