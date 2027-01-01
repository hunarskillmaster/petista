'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, PawPrint, Stethoscope, Calendar, ShieldCheck, MoreHorizontal, Edit, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getSamplePets } from '@/lib/data'
import type { Pet } from '@/types'

export default async function PetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { id } = await params
  const pets = getSamplePets()
  const pet = pets.find((p) => p.id === id)

  if (!pet) {
    return (
      <div className="max-w-2xl mx-auto py-12">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/pets" className="p-2 hover:bg-ice-LIGHT rounded-lg">
            <ArrowLeft className="h-5 w-5 text-navy-700" />
          </Link>
          <h1 className="text-2xl font-semibold text-navy-900">Pet not found</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto py-6">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/pets" className="p-2 hover:bg-ice-LIGHT rounded-lg">
          <ArrowLeft className="h-5 w-5 text-navy-700" />
        </Link>
        <h1 className="text-2xl font-semibold text-navy-900">{pet.name}</h1>
        <Badge variant="default" className="ml-auto text-[11px] px-2 py-1">
          {pet.species.charAt(0).toUpperCase() + pet.species.slice(1)}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Left: photo + quick facts */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-0">
              <div className="relative h-64">
                <img
                  src={pet.avatarUrl ?? 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80'}
                  alt={pet.name}
                  className="h-full w-full object-cover rounded-xl border border-border"
                />
                <div className="absolute inset-0 rounded-xl bg-black/10" aria-hidden="true" />
              </div>
            </CardContent>
            <CardFooter className="pt-4 pb-6">
              <Link href="/pets/add">
                <Button variant="outline" size="sm" className="w-full">
                  <Plus className="h-3.5 w-3.5 mr-1" /> Add another pet
                </Button>
              </Link>
            </CardFooter>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-sm">Quick facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <FactRow label="Breed" value={pet.breed ?? 'Not specified'} />
              <FactRow label="Sex" value={pet.sex ?? 'Prefer not to say'} />
              <FactRow
                label="Date of birth"
                value={pet.dateOfBirth ? new Date(pet.dateOfBirth).toLocaleDateString('en-IN') : 'Not set'}
              />
              <FactRow label="Weight" value={pet.weight ?? 'Not set'} />
            </CardContent>
          </Card>
        </div>

        {/* Right: details, health, actions */}
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>About {pet.name}</CardTitle>
                <CardDescription>
                  Species, breed and care notes for providers and sitters.
                </CardDescription>
              </div>
              <Link href={`/pets/${pet.id}/edit`}>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-1" /> Edit pet
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {pet.notes ? (
                <p className="text-navy-700 leading-relaxed">{pet.notes}</p>
              ) : (
                <p className="text-foreground-muted text-sm italic">
                  No notes yet. Add details that help vets and sitters care for
                  {pet.name}.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Health & records</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <StatTile label="Vaccinations" value="2 up to date" icon={<ShieldCheck className="h-4 w-4" />} />
                <StatTile label="Medications" value="None active" icon={<Stethoscope className="h-4 w-4" />} />
                <StatTile label="Next reminder" value="Rabies booster · 14 days" icon={<Calendar className="h-4 w-4" />} />
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-sm text-foreground-muted">
                  Health records, vaccination history, medication tracking and
                  veterinary visit timelines can be managed from the Health
                  section.
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Link href="/health">
                <Button size="sm" className="w-full">
                  Go to Health
                </Button>
              </Link>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-3">
              <Button variant="outline" size="sm" className="w-full">
                Book nearby service
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                Share profile
              </Button>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={() => {}}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm border-b border-border pb-2 last:border-0">
      <span className="text-foreground-muted">{label}</span>
      <span className="text-navy-900 font-medium">{value}</span>
    </div>
  )
}

function StatTile({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-white p-3">
      <div className="flex items-center gap-2 mb-1">
        <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-PRIMARY/10 text-blue-PRIMARY">
          {icon}
        </div>
        <p className="text-[10px] text-foreground-muted uppercase tracking-wider">{label}</p>
      </div>
      <p className="text-sm font-semibold text-navy-900">{value}</p>
    </div>
  )
}
