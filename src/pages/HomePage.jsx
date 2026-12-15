import { HeroSection } from '../components/home/HeroSection'
import { WhyAndFeaturedSection } from '../components/home/WhyAndFeaturedSection'
import { MatchImpactCtaSection } from '../components/home/MatchImpactCtaSection'

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <WhyAndFeaturedSection />
      <MatchImpactCtaSection />
    </div>
  )
}
