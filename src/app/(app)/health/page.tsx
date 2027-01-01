'use client'

import * as React from 'react'
import { Calendar, Stethoscope, PawPrint, ShieldCheck, Clock, List } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const REMINDERS = [
  { title: 'Rabies booster', pet: 'Milo', due: '14 days from now', status: 'upcoming' as const },
  { title: 'Deworming', pet: 'Luna', due: '2 days ago', status: 'overdue' as const },
  { title: 'Annual check-up', pet: 'Kiwi', due: '30 days from now', status: 'upcoming' as const },
]

const HEALTH_RECORDS = [
  { title: 'Rabies vaccination', type: 'vaccination' as const, date: '10 Mar 2025', provider: 'Paws & Claws Clinic' },
  { title: 'Dental cleaning', type: 'visit' as const, date: '5 Jan 2025', provider: 'Paws & Claws Clinic' },
  { title: 'Flea treatment', type: 'medication' as const, date: '20 Feb 2025', provider: 'Glamour Tails Grooming' },
]

export default function HealthPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-navy-900">Health</h1>
        <p className="text-sm text-foreground-muted">
          Medical history, vaccinations, medications and reminders for all your
          pets.
        </p>
      </div>

      <div className="rounded-lg border border-gold-PREMIUM/30 bg-gold-PREMIUM/5 p-4 text-sm text-amber-800">
        Sample content — health records shown here are prototype data.
      </div>

      {/* Upcoming reminders */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming reminders</CardTitle>
          <CardDescription>Stay on top of vaccinations and check-ups.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {REMINDERS.map((r) => (
            <ReminderItem key={r.title} reminder={r} />
          ))}
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Medical history */}
        <Card>
          <CardHeader>
            <CardTitle>Medical history</CardTitle>
            <CardDescription>Past visits and treatments.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {HEALTH_RECORDS.map((r) => (
                <RecordItem key={r.title} record={r} />
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm" className="w-full">
              Add record
            </Button>
          </CardFooter>
        </Card>

        {/* Medication tracking */}
        <Card>
          <CardHeader>
            <CardTitle>Medication tracking</CardTitle>
            <CardDescription>Active medications and schedules.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-32 flex flex-col items-center justify-center text-center rounded-lg border-2 border-dashed border-border bg-ice-LIGHT p-4">
              <Stethoscope className="h-10 w-10 text-foreground-muted mb-3" />
              <h4 className="text-sm font-semibold text-navy-900">No active medications</h4>
              <p className="text-xs text-foreground-muted mt-1">Add a medication to track doses and refills.</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="sm" className="w-full">Add medication</Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Health timeline</CardTitle>
          <CardDescription>A chronological view of your pet’s health events.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute left-2.5 top-0 bottom-0 w-0.5 bg-border" />
            {HEALTH_RECORDS.map((r, i) => (
              <TimelineItem key={r.title} record={r} last={i === HEALTH_RECORDS.length - 1} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ReminderItem({ reminder }: { reminder: { title: string; pet: string; due: string; status: 'upcoming' | 'overdue' } }) {
  const statusVariant = reminder.status === 'overdue' ? 'warning' : 'default'
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-ice-LIGHT transition-colors">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY shrink-0">
        <Calendar className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-navy-900">{reminder.title}</p>
        <p className="text-xs text-foreground-muted">{reminder.pet} · {reminder.due}</p>
      </div>
      <Badge variant={statusVariant}>
        {reminder.status === 'overdue' ? 'Overdue' : 'Upcoming'}
      </Badge>
    </div>
  )
}

function RecordItem({ record }: { record: { title: string; type: string; date: string; provider: string } }) {
  const iconByType: Record<string, React.ElementType> = {
    vaccination: ShieldCheck,
    visit: Stethoscope,
    medication: ShieldCheck,
    note: List,
  }
  const Icon = iconByType[record.type] || PawPrint
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ice-LIGHT text-navy-700 shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-sm font-medium text-navy-900">{record.title}</p>
        <p className="text-xs text-foreground-muted">{record.provider} · {record.date}</p>
      </div>
    </div>
  )
}

function TimelineItem({ record, last }: { record: { title: string; date: string; provider: string }; last: boolean }) {
  return (
    <div className="relative pl-8 pb-6">
      <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 border-blue-PRIMARY bg-white" />
      {!last && (
        <div className="absolute left-1 top-6 bottom-1 w-0.5 bg-border" />
      )}
      <p className="text-sm font-medium text-navy-900">{record.title}</p>
      <p className="text-xs text-foreground-muted">{record.provider} · {record.date}</p>
    </div>
  )
}
