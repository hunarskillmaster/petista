'use client'

import * as React from 'react'
import Link from 'next/link'
import { PawPrint, Stethoscope, Calendar, Plus, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getSamplePets, IS_SAMPLE_DATA } from '@/lib/data'
import type { Pet } from '@/types'

export default function PetsPage() {
  const pets = getSamplePets()

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-navy-900">Your pets</h1>
          <p className="text-sm text-foreground-muted">
            Manage profiles for {pets.length} pet{s(pets.length)}. Add health
            records, vaccinations and reminders from each pet's profile.
          </p>
        </div>
        <Link href="/pets/add">
          <Button>Add a pet <Plus className="h-4 w-4 ml-1" /></Button>
        </Link>
      </div>

      {IS_SAMPLE_DATA && (
        <div className="rounded-lg border border-gold-PREMIUM/30 bg-gold-PREMIUM/5 p-3 text-xs text-amber-800">
          Sample content — pet profiles shown here are prototype data.
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pets.length > 0 ? (
          pets.map((pet) => <PetCard key={pet.id} pet={pet} />)
        ) : (
          <div className="col-span-full">
            <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border-2 border-dashed border-border bg-ice-LIGHT">
              <PawPrint className="h-12 w-12 text-foreground-muted mb-3" />
              <h3 className="text-lg font-semibold text-navy-900">No pets yet</h3>
              <p className="text-sm text-foreground-muted mt-1">
                Add your first pet to get started with health records,
                reminders and bookings.
              </p>
              <Link href="/pets/add">
                <Button className="mt-4">Add your first pet</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function s(n: number) {
  return n === 1 ? '' : 's'
}

function PetCard({ pet }: { pet: Pet }) {
  return (
    <Card className="hover:shadow-card transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-center gap-2">
          <img
            src={pet.avatarUrl ?? 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80'}
            alt={pet.name}
            className="h-10 w-10 rounded-full object-cover border border-border"
          />
          <div>
            <CardTitle className="text-base">{pet.name}</CardTitle>
            <CardDescription className="text-[11px] leading-none">
              {pet.breed ?? pet.species} · {pet.sex ?? 'Sex not specified'}
            </CardDescription>
          </div>
        </div>
        <Badge variant="default" className="text-[10px] px-2 py-1">
          {pet.species.charAt(0).toUpperCase() + pet.species.slice(1)}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1 text-foreground-muted">
            <Calendar className="h-3 w-3" />
            <span>{pet.dateOfBirth ? age(pet.dateOfBirth) + ' yrs' : 'Age not set'}</span>
          </div>
          <div className="flex items-center gap-1 text-foreground-muted justify-end">
            <span>{pet.weight ?? 'Weight not set'}</span>
          </div>
        </div>
        {pet.notes && (
          <p className="text-xs text-foreground-muted line-clamp-2">{pet.notes}</p>
        )}
      </CardContent>
      <CardFooter>
        <Link href={`/pets/${pet.id}`}>
          <Button variant="outline" size="sm" className="w-full">
            View details <ChevronRight className="h-3.5 w-3.5 ml-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

function age(dob: string) {
  const today = new Date()
  const birth = new Date(dob)
  let y = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) y -= 1
  return y
}
