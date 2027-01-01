/* ==========================================================================
   PETISTA — Shared TypeScript Types
   These types describe the frontend domain model. They are deliberately
   separated from any data-access logic so the frontend can later be wired
   to the existing Supabase backend without leaking backend concerns.
   ========================================================================== */

export type PetSpecies =
  | 'dog'
  | 'cat'
  | 'bird'
  | 'reptile'
  | 'fish'
  | 'small-mammal'
  | 'amphibian'
  | 'other'

export type PetSex = 'male' | 'female' | 'prefer-not-to-say'

export type UserRole = 'owner' | 'provider' | 'both'

export type User = {
  id: string
  email: string
  fullName: string
  phone?: string
  avatarUrl?: string
  role: UserRole
  location?: string
  createdAt: string
}

export type Pet = {
  id: string
  ownerId: string
  name: string
  species: PetSpecies
  breed?: string
  sex?: PetSex
  dateOfBirth?: string
  weight?: string
  avatarUrl?: string
  notes?: string
  isActive: boolean
  createdAt: string
}

export type ServiceType =
  | 'veterinarian'
  | 'groomer'
  | 'trainer'
  | 'pet-sitter'
  | 'dog-walker'
  | 'other'

export type Provider = {
  id: string
  userId: string
  businessName: string
  serviceTypes: ServiceType[]
  description: string
  location: string
  rating: number
  reviewCount: number
  avatarUrl?: string
  coverImageUrl?: string
  isVerified: boolean
  isApproved: boolean // approved provider role — cannot be self-granted
  createdAt: string
}

export type Service = {
  id: string
  providerId: string
  name: string
  description: string
  price: number // in INR
  durationMinutes: number
  serviceType: ServiceType
}

export type Booking = {
  id: string
  petId: string
  ownerId: string
  providerId: string
  serviceId: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  scheduledAt: string
  createdAt: string
}

export type Review = {
  id: string
  bookingId: string
  authorId: string
  authorName: string
  authorAvatar?: string
  rating: number
  comment: string
  createdAt: string
}

export type HealthRecord = {
  id: string
  petId: string
  title: string
  type: 'vaccination' | 'medication' | 'visit' | 'note'
  date: string
  provider?: string
  notes?: string
}

export type Reminder = {
  id: string
  petId: string
  title: string
  dueDate: string
  status: 'upcoming' | 'overdue' | 'completed'
}

export type Post = {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  imageUrl?: string
  likes: number
  commentCount: number
  createdAt: string
}

export type Notification = {
  id: string
  userId: string
  title: string
  body: string
  read: boolean
  createdAt: string
}

export type SampleDataNotice = {
  readonly sample: true
}

/* Navigation */
export type NavItem = {
  label: string
  href: string
  icon: React.ElementType
  badge?: number
}

export type DashboardVariant = 'owner' | 'provider'
