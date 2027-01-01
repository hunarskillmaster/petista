/* ==========================================================================
   PETISTA — Backend Integration Boundary
   
   IMPORTANT: This file is a PROTOTYPE boundary only.
   
   The final application will connect to the existing PETISTA Supabase
   backend (Supabase Auth, public.profiles, public.user_roles, public.pets,
   etc.) using ONE shared Supabase project and ONE authentication system.
   
   This file does NOT connect to Supabase. It exports mock/sample data and
   placeholder helpers so the frontend can be developed and reviewed
   independently. All data here is clearly identified as sample content and
   must not be presented as real or connected to Supabase.
   
   Never claim a feature is connected to Supabase unless it genuinely is.
   ========================================================================== */

import type {
  User,
  Pet,
  Provider,
  Service,
  Booking,
  Review,
  HealthRecord,
  Reminder,
  Post,
  Notification,
  PetSpecies,
  ServiceType,
} from '@/types'

export const IS_SAMPLE_DATA = true

/* ------------------------------------------------------------------ */
/* Sample users                                                       */
/* ------------------------------------------------------------------ */

export const SAMPLE_USER: User = {
  id: 'user_001',
  email: 'owner@example.in',
  fullName: 'Aanya Sharma',
  phone: '+91 98765 43210',
  role: 'both',
  location: 'Bandra West, Mumbai, Maharashtra',
  avatarUrl:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
  createdAt: '2025-11-10T08:30:00Z',
}

/* ------------------------------------------------------------------ */
/* Sample pets                                                        */
/* ------------------------------------------------------------------ */

export const SAMPLE_PETS: Pet[] = [
  {
    id: 'pet_001',
    ownerId: 'user_001',
    name: 'Milo',
    species: 'dog',
    breed: 'Golden Retriever',
    sex: 'male',
    dateOfBirth: '2021-05-14',
    weight: '28 kg',
    avatarUrl:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
    notes: 'Loves long walks and swimming. Friendly with other dogs.',
    isActive: true,
    createdAt: '2025-12-01T10:00:00Z',
  },
  {
    id: 'pet_002',
    ownerId: 'user_001',
    name: 'Luna',
    species: 'cat',
    breed: 'Ragdoll',
    sex: 'female',
    dateOfBirth: '2022-09-22',
    weight: '5.2 kg',
    avatarUrl:
      'https://images.unsplash.com/photo-1514888286973-46c668542da7?auto=format&fit=crop&w=600&q=80',
    notes: 'Indoor cat. Enjoys window perches and feather toys.',
    isActive: true,
    createdAt: '2025-12-01T10:05:00Z',
  },
  {
    id: 'pet_003',
    ownerId: 'user_001',
    name: 'Kiwi',
    species: 'bird',
    breed: 'Budgerigar',
    sex: 'female',
    dateOfBirth: '2023-02-10',
    weight: '0.04 kg',
    avatarUrl:
      'https://images.unsplash.com/photo-1552850657-c390637833f6?auto=format&fit=crop&w=600&q=80',
    notes: 'Talks and mimics sounds. Needs daily social interaction.',
    isActive: true,
    createdAt: '2025-12-01T10:10:00Z',
  },
]

/* ------------------------------------------------------------------ */
/* Sample providers                                                   */
/* ------------------------------------------------------------------ */

export const SAMPLE_PROVIDERS: Provider[] = [
  {
    id: 'prov_001',
    userId: 'prov_user_001',
    businessName: 'Paws & Claws Veterinary Clinic',
    serviceTypes: ['veterinarian'],
    description:
      'Comprehensive veterinary care for dogs, cats and exotic pets. Modern diagnostics and surgical suite.',
    location: 'Bandra West, Mumbai',
    rating: 4.9,
    reviewCount: 128,
    avatarUrl:
      'https://images.unsplash.com/photo-1622262367729-1b87fcb7ee2a?auto=format&fit=crop&w=600&q=80',
    coverImageUrl:
      'https://images.unsplash.com/photo-1551084832-e1628e978353?auto=format&fit=crop&w=1200&q=80',
    isVerified: true,
    isApproved: true,
    createdAt: '2024-03-15T00:00:00Z',
  },
  {
    id: 'prov_002',
    userId: 'prov_user_002',
    businessName: 'Glamour Tails Grooming',
    serviceTypes: ['groomer'],
    description:
      'Breed-specific grooming, spa baths and nail care in a calm, fear-free environment.',
    location: 'Juhu, Mumbai',
    rating: 4.8,
    reviewCount: 94,
    avatarUrl:
      'https://images.unsplash.com/photo-1585110396000-9ffd4d1c7bfa?auto=format&fit=crop&w=600&q=80',
    isVerified: true,
    isApproved: true,
    createdAt: '2024-05-20T00:00:00Z',
  },
  {
    id: 'prov_003',
    userId: 'prov_user_003',
    businessName: 'Happy Paws Dog Walking',
    serviceTypes: ['dog-walker', 'pet-sitter'],
    description:
      'Trusted dog walking and in-home pet sitting across South Mumbai.',
    location: 'Colaba, Mumbai',
    rating: 4.7,
    reviewCount: 67,
    avatarUrl:
      'https://images.unsplash.com/photo-1537151597451-7d8b4b6a1b65?auto=format&fit=crop&w=600&q=80',
    isVerified: false,
    isApproved: true,
    createdAt: '2024-08-10T00:00:00Z',
  },
]

/* ------------------------------------------------------------------ */
/* Sample services                                                    */
/* ------------------------------------------------------------------ */

export const SAMPLE_SERVICES: Service[] = [
  {
    id: 'svc_001',
    providerId: 'prov_001',
    name: 'General Wellness Consultation',
    description: 'Routine health check-up and vaccination review.',
    price: 700,
    durationMinutes: 30,
    serviceType: 'veterinarian',
  },
  {
    id: 'svc_002',
    providerId: 'prov_001',
    name: 'Dental Cleaning',
    description: 'Professional dental scaling and polishing.',
    price: 3500,
    durationMinutes: 60,
    serviceType: 'veterinarian',
  },
  {
    id: 'svc_003',
    providerId: 'prov_002',
    name: 'Full Groom & Spa Bath',
    description: 'Breed-appropriate grooming with conditioning bath.',
    price: 1800,
    durationMinutes: 75,
    serviceType: 'groomer',
  },
  {
    id: 'svc_004',
    providerId: 'prov_003',
    name: 'Group Dog Walk',
    description: '45-minute supervised group walk.',
    price: 400,
    durationMinutes: 45,
    serviceType: 'dog-walker',
  },
]

/* ------------------------------------------------------------------ */
/* Placeholder helpers (NOT connected to Supabase)                    */
/* ------------------------------------------------------------------ */

/**
 * Placeholder: would call Supabase Auth sign-in.
 * NOT connected — returns a resolved sample user for prototyping only.
 */
export async function mockSignIn(_email: string, _password: string) {
  return {
    user: SAMPLE_USER,
    error: null as { message?: string } | null,
  }
}

/**
 * Placeholder: would call Supabase Auth sign-up.
 * NOT connected — returns a resolved sample user for prototyping only.
 */
export async function mockSignUp(
  _email: string,
  _password: string,
  _fullName: string,
) {
  return {
    user: SAMPLE_USER,
    error: null as { message?: string } | null,
  }
}

/**
 * Fetch sample pets. Marked as sample data.
 */
export function getSamplePets(): Pet[] {
  return SAMPLE_PETS
}

/**
 * Fetch sample providers. Marked as sample data.
 */
export function getSampleProviders(): Provider[] {
  return SAMPLE_PROVIDERS
}

/**
 * Fetch sample services. Marked as sample data.
 */
export function getSampleServices(): Service[] {
  return SAMPLE_SERVICES
}

export type {
  User,
  Pet,
  Provider,
  Service,
  Booking,
  Review,
  HealthRecord,
  Reminder,
  Post,
  Notification,
  PetSpecies,
  ServiceType,
}
