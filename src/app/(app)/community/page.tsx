'use client'

import * as React from 'react'
import { Users, PawPrint, MapPin, Heart, MessageCircle, Search, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

const TABS = [
  { key: 'feed', label: 'Community feed', icon: Users },
  { key: 'playdates', label: 'Playdates', icon: PawPrint },
  { key: 'lost-found', label: 'Lost & found', icon: MapPin },
  { key: 'adoption', label: 'Adoption', icon: Heart },
]

const POSTS = [
  {
    id: 'p1',
    author: 'Aanya Sharma',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
    content: "Milo made a new friend at the park today! He's so much happier with regular playdates.",
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
    likes: 24,
    comments: 6,
    time: '2 hours ago',
  },
  {
    id: 'p2',
    author: 'Rahul Nair',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    content: 'Looking for a reliable dog walker in Bandra West for weekday evenings. Recommendations welcome!',
    likes: 12,
    comments: 4,
    time: '5 hours ago',
  },
]

export default function CommunityPage() {
  const [activeTab, setActiveTab] = React.useState('feed')

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-navy-900">Community</h1>
          <p className="text-sm text-foreground-muted">
            Connect with fellow pet parents, arrange playdates and discover
            pets available for adoption.
          </p>
        </div>
        <Button>
          <MessageCircle className="h-4 w-4 mr-1.5" /> Create post
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg border border-border bg-white p-0.5">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-4 py-2 rounded-md text-sm font-medium transition-colors',
              activeTab === tab.key
                ? 'bg-blue-PRIMARY text-navy-900'
                : 'text-foreground-muted hover:bg-ice-LIGHT',
            )}
          >
            <tab.icon className="h-4 w-4 mr-1.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted h-4 w-4" />
        <Input
          placeholder="Search posts, groups or pets…"
          className="pl-10"
        />
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {POSTS.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
        <div className="flex justify-center py-4">
          <Button variant="outline" size="sm">Load more</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <CommunityTile
          title="Puppy playdates — Mumbai"
          description="Weekly meet-ups for young dogs and their owners."
          icon={<PawPrint className="h-5 w-5" />}
          href="#"
        />
        <CommunityTile
          title="Lost & found alert"
          description="Report a missing pet or help reunite one with its family."
          icon={<MapPin className="h-5 w-5" />}
          href="#"
        />
        <CommunityTile
          title="Adoption: Senior cats"
          description="Older cats looking for quiet, loving homes."
          icon={<Heart className="h-5 w-5" />}
          href="#"
        />
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

function PostCard({ post }: { post: { id: string; author: string; avatar: string; content: string; image?: string; likes: number; comments: number; time: string } }) {
  return (
    <Card className="hover:shadow-card transition-shadow">
      <CardHeader className="flex items-center gap-3 p-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white overflow-hidden shrink-0">
          <img src={post.avatar} alt={post.author} className="h-full w-full object-cover rounded-full" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-navy-900 truncate">{post.author}</p>
          <p className="text-xs text-foreground-muted">{post.time}</p>
        </div>
        <Button variant="ghost" size="sm" className="h-7 p-1">
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-navy-700 leading-relaxed mb-3">{post.content}</p>
        {post.image && (
          <div className="aspect-video rounded-xl border border-border overflow-hidden mb-3">
            <img src={post.image} alt="Post" className="h-full w-full object-cover" />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-3">
        <div className="flex items-center gap-2 text-xs text-foreground-muted">
          <span className="flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" />
            {post.likes}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" />
            {post.comments}
          </span>
        </div>
      </CardFooter>
    </Card>
  )
}

function CommunityTile({ title, description, icon, href }: { title: string; description: string; icon: React.ReactNode; href: string }) {
  return (
    <Card className="group hover:shadow-card transition-shadow">
      <CardContent className="p-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg mb-4 bg-blue-PRIMARY/10 text-blue-PRIMARY group-hover:bg-blue-PRIMARY group-hover:text-white transition-colors">
          {icon}
        </div>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Link href={href}>
          <Button variant="outline" size="sm" className="w-full">
            Join <ChevronRight className="h-3.5 w-3.5 ml-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
