import { HeroSection } from "@/components/hero-section"
import { PainPointsSection } from "@/components/pain-points-section"
import { BenefitsSection } from "@/components/benefits-section"
import { TransformationsCarousel } from "@/components/transformations-carousel"
import { TestimonialsSection } from "@/components/testimonials-section"
import { SpecialOfferSection } from "@/components/special-offer-section"
import { UrgencySection } from "@/components/urgency-section"
import { GuaranteeSection } from "@/components/guarantee-section"
// import { PricingSection } from "@/components/pricing-section"
// import { FinalCTASection } from "@/components/final-cta-section"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <PainPointsSection />
      <BenefitsSection />
      <TransformationsCarousel />
      <TestimonialsSection />
      <SpecialOfferSection />
      <UrgencySection />
      <GuaranteeSection />
      {/* <PricingSection /> */}
      {/* <FinalCTASection /> */}
    </main>
  )
}
