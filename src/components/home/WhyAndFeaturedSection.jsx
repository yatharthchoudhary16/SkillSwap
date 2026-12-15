import { Link } from 'react-router-dom'
import { ArrowUpRight, BrainCircuit, Clock, Coins, Star } from 'lucide-react'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { SectionHeader } from '../ui/SectionHeader'
import {
  FEATURED_MENTORS,
  FEATURED_SKILLS,
  HOW_IT_WORKS_STEPS,
} from '../../data/homeData'

export function WhyAndFeaturedSection() {
  return (
    <>
      {/* 3. Why SkillSwap Exists */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Why SkillSwap Exists"
              title="Knowledge shouldn't be gated behind paywalls."
              subtitle="Everyone has a skill someone else is trying to master. SkillSwap turns your expertise into platform credits—so teaching unlocks learning."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Card>
                <div className="font-mono-tech text-xs text-[#35D9FF]">01 / ZERO MONEY</div>
                <p className="mt-2 text-sm text-[#8FA6B9]">
                  Exchange 1-on-1 mentorship using earned credits instead of cash.
                </p>
              </Card>
              <Card>
                <div className="font-mono-tech text-xs text-[#35D9FF]">02 / RECIPROCAL</div>
                <p className="mt-2 text-sm text-[#8FA6B9]">
                  Teach a session, earn credits, and book any skill on the network.
                </p>
              </Card>
            </div>
          </div>

          {/* Holographic Knowledge-Sharing Visual */}
          <Card className="relative overflow-hidden p-8 flex items-center justify-center min-h-[300px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(53,217,255,0.18),transparent_65%)]" />
            <div className="relative flex flex-col items-center text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#35D9FF]/50 bg-[#071522]/90 shadow-[0_0_45px_rgba(53,217,255,0.3)]">
                <BrainCircuit className="h-11 w-11 text-[#35D9FF]" />
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-[#F5F8FC]">
                Holographic Knowledge Exchange
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#8FA6B9]">
                Every completed session strengthens the collective skill graph.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Featured Skills */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Featured Skills"
            title="High-impact sessions ready to book"
          />
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#35D9FF] hover:text-[#9BEFFF]"
          >
            View all skills <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_SKILLS.map((skill) => (
            <Link key={skill.id} to={`/skills/${skill.id}`} className="group">
              <Card hover className="h-full flex flex-col justify-between p-0 overflow-hidden">
                <div className={`h-28 bg-gradient-to-br ${skill.gradient} p-5 flex items-start justify-between`}>
                  <Badge tone="ice">{skill.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5F8FC]">
                    <Star className="h-3.5 w-3.5 fill-[#35D9FF] text-[#35D9FF]" />
                    {skill.rating}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F5F8FC] group-hover:text-[#35D9FF] transition-colors">
                      {skill.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#8FA6B9]">by {skill.mentor}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#9BEFFF]/10 pt-3 text-xs text-[#8FA6B9]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#35D9FF]" />
                      {skill.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#F5F8FC]">
                      <Coins className="h-3.5 w-3.5 text-[#35D9FF]" />
                      {skill.credits} CR
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. How Skill Exchange Works */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How Skill Exchange Works"
          title="Six connected steps from curiosity to mastery"
          align="center"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <Card key={step.num} hover className="relative p-5">
              <div className="font-mono-tech text-xs font-bold text-[#35D9FF]">
                {step.num}
              </div>
              <h3 className="font-display mt-2 text-base font-bold text-[#F5F8FC]">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#8FA6B9]">{step.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. Featured Mentors */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Mentors"
          title="Learn directly from active peers"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FEATURED_MENTORS.map((mentor) => (
            <Card key={mentor.id} hover>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#35D9FF]/40 bg-[#102A40] font-mono-tech text-sm font-bold text-[#35D9FF]">
                  {mentor.initials}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#F5F8FC]">
                    {mentor.name}
                  </h3>
                  <p className="text-xs text-[#8FA6B9]">{mentor.role}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {mentor.teaches.map((t) => (
                  <Badge key={t} tone="cyan">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#9BEFFF]/10 pt-3 text-xs text-[#8FA6B9]">
                <span>{mentor.sessions} sessions taught</span>
                <span className="inline-flex items-center gap-1 text-[#F5F8FC] font-semibold">
                  <Star className="h-3.5 w-3.5 fill-[#35D9FF] text-[#35D9FF]" />
                  {mentor.rating}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
