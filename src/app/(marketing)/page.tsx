import { Hero } from '@/components/sections/hero'
import { ProductIntroduction } from '@/components/sections/product-intro'
import { CoreFeatures } from '@/components/sections/features'
import { HowItWorks } from '@/components/sections/how-it-works'
import { PetOwnerExperience } from '@/components/sections/roles'
import { ServiceProviderExperience } from '@/components/sections/roles'
import { PetistaAI } from '@/components/sections/petista-ai'
import { Community } from '@/components/sections/community'
import { Testimonials, CTA } from '@/components/sections/testimonials'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <ProductIntroduction />
      <CoreFeatures />
      <HowItWorks />
      <PetOwnerExperience />
      <ServiceProviderExperience />
      <PetistaAI />
      <Community />
      <Testimonials />
      <CTA />
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <Link href="/auth/signup" className="text-sm font-medium text-blue-PRIMARY hover:underline">
          Already have an account? Log in
        </Link>
      </div>
    </>
  )
}
