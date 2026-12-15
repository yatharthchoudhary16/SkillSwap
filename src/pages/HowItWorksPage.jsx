import { ArrowRight, Sparkles } from 'lucide-react'
import { HOW_IT_WORKS_STEPS } from '../data/homeData'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'

export function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="How It Works"
        title="Six Connected Stages of Skill Exchange"
        subtitle="No money changes hands. Your time and expertise power a reciprocal peer-learning economy."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <Card key={step.num} hover className="relative overflow-hidden p-7">
            <div className="font-display text-5xl font-extrabold text-[#35D9FF]/20">
              {step.num}
            </div>
            <h2 className="font-display mt-3 text-2xl font-bold text-[#F5F8FC]">
              {step.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8FA6B9]">{step.desc}</p>
          </Card>
        ))}
      </div>

      <Card className="p-10 text-center">
        <Sparkles className="mx-auto h-7 w-7 text-[#35D9FF]" />
        <h2 className="font-display mt-4 text-3xl font-bold text-[#F5F8FC]">
          Start with 10 Demo Credits
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#8FA6B9]">
          Explore the marketplace to book your first session or open Mentor Desk to teach.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Button to="/marketplace" size="lg">
            Explore Marketplace
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button to="/mentor" variant="secondary" size="lg">
            Open Mentor Desk
          </Button>
        </div>
      </Card>
    </div>
  )
}
