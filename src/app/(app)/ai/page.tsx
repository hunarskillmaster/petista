'use client'

import * as React from 'react'
import { MessageCircle, PawPrint, Sparkles, ShieldAlert, ChevronRight, Star } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

const PETS = [
  { id: 'pet_001', name: 'Milo', species: 'Dog', breed: 'Golden Retriever' },
  { id: 'pet_002', name: 'Luna', species: 'Cat', breed: 'Ragdoll' },
  { id: 'pet_003', name: 'Kiwi', species: 'Bird', breed: 'Budgerigar' },
]

const SUGGESTIONS = [
  'What can I feed my Golden Retriever puppy?',
  'How often should I groom a Ragdoll cat?',
  'Budgie not eating — what should I do?',
  'Signs of heatstroke in dogs',
]

const HISTORY = [
  { role: 'assistant' as const, text: "Hi! I'm PETISTA AI. How can I help with Milo today?" },
  { role: 'user' as const, text: "What's a good feeding schedule for a 3-year-old Golden Retriever?" },
  { role: 'assistant' as const, text: 'Adult dogs typically do well with two meals a day — morning and evening. Adjust portions based on Milo’s weight and activity level.' },
]

export default function AIPage() {
  const [selectedPet, setSelectedPet] = React.useState(PETS[0])
  const [input, setInput] = React.useState('')
  const [messages, setMessages] = React.useState(HISTORY)
  const [isSending, setIsSending] = React.useState(false)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    const userMsg = input
    setInput('')
    setIsSending(true)
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }])
    setTimeout(() => {
      setIsSending(false)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Based on ${selectedPet.name}’s profile (${selectedPet.breed}), here’s general guidance: ${sampleReply(userMsg)}`,
        },
      ])
    }, 900)
  }

  return (
    <div className="max-w-3xl mx-auto py-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-navy-900">PETISTA AI</h1>
          <p className="text-sm text-foreground-muted">
            Your pet-context aware assistant for everyday care questions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Label className="text-xs font-medium text-navy-700">Pet context</Label>
          <select
            value={selectedPet.id}
            onChange={(e) => setSelectedPet(PETS.find((p) => p.id === e.target.value)!)}
            className="pl-3 py-1.5 rounded-md border border-border bg-white text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50"
          >
            {PETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.breed}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 h-[70vh]">
        {/* Suggested questions + history */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Suggested questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInput(s)
                    // auto-send after short delay
                  }}
                  className="flex w-full items-start gap-3 rounded-lg border border-border bg-white p-3 text-left text-sm text-navy-700 hover:bg-ice-LIGHT hover:text-navy-900 transition-colors"
                >
                  <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-blue-PRIMARY" />
                  <span className="line-clamp-1">{s}</span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Conversation */}
        <div className="lg:col-span-3 flex flex-col">
          <Card className="flex-1 flex flex-col min-h-0 shadow-card">
            <CardHeader className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-PRIMARY/10 text-blue-PRIMARY">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-sm">PETISTA AI</CardTitle>
                  <CardDescription className="text-[10px]">Assistant · {selectedPet.name}</CardDescription>
                </div>
              </div>
              <Badge variant="secondary" className="text-[10px] px-2 py-1">Conversation history</Badge>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <MessageBubble key={i} message={m} />
              ))}
              {isSending && (
                <div className="flex gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-PREMIUM/20 text-amber-800 shrink-0">
                    <PawPrint className="h-4 w-4" />
                  </div>
                  <div className="flex w-full flex-col gap-1.5">
                    <div className="h-3 w-3/4 rounded-md bg-border" />
                    <div className="h-3 w-1/2 rounded-md bg-border" />
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="p-3">
              <form onSubmit={handleSend} className="relative">
                <Input
                  placeholder="Ask about your pet’s care…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="pl-10 pr-10 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-PRIMARY/50"
                />
                <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted h-4 w-4" />
                <button
                  type="submit"
                  disabled={isSending || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-blue-PRIMARY hover:bg-blue-PRIMARY/10 rounded-md transition-colors disabled:opacity-50 disabled:pointer-events-none"
                  aria-label="Send"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </form>
            </CardFooter>
          </Card>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-gold-PREMIUM/30 bg-gold-PREMIUM/5 p-4">
        <div className="flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-amber-600" />
          <div className="text-xs text-amber-800 leading-relaxed">
            <p className="font-semibold">Important:</p>
            <p className="mt-0.5">
              PETISTA AI is a pet-care information assistant. It is{' '}
              <strong>not</strong> a replacement for veterinary diagnosis or
              emergency veterinary care. If your pet is unwell or injured,
              contact a veterinarian or emergency clinic immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={className}>{children}</span>
}

function MessageBubble({ message }: { message: { role: 'user' | 'assistant'; text: string } }) {
  return (
    <div className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
      <div className={cn(
        'rounded-2xl p-3 max-w-[80%] text-sm leading-relaxed',
        message.role === 'user'
          ? 'bg-blue-PRIMARY text-white'
          : 'border border-border bg-white text-navy-700',
      )}>
        {message.text}
      </div>
      {message.role === 'assistant' && (
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] text-foreground-muted">PETISTA AI · General info only</span>
        </div>
      )}
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

function sampleReply(q: string) {
  const lower = q.toLowerCase()
  if (lower.includes('feed') || lower.includes('food')) {
    return 'Most adult dogs do well with two measured meals daily. Puppies need more frequent, smaller meals. Your vet can confirm the right portion for Milo’s age and weight.'
  }
  if (lower.includes('groom')) {
    return 'Ragdolls benefit from brushing 2–3 times a week to prevent mats, plus regular nail trims and ear checks.'
  }
  if (lower.includes('budgie') || lower.includes('eat')) {
    return 'A loss of appetite in birds can be serious quickly. Offer fresh seed and greens, and contact an avian vet if it continues.'
  }
  return 'I can help with everyday feeding, grooming, behaviour and wellness questions based on your pet’s profile.'
}
