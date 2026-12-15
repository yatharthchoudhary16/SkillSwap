import { ArrowRight, BookOpen, GitCompareArrows, Sparkles } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { DEMO_TESTIMONIALS, FEATURED_SKILLS } from '../../data/homeData'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { SectionHeader } from '../ui/SectionHeader'

export function MatchImpactCtaSection() {
  const { members, activeMember } = useDemo()

  const complementaryMatches = members
    .filter((m) => m.id !== activeMember.id)
    .map((other) => {
      const theyTeachYouWant = other.teachSkills.filter((s) =>
        activeMember.learnSkills.includes(s)
      )
      const youTeachTheyWant = activeMember.teachSkills.filter((s) =>
        other.learnSkills.includes(s)
      )
      return {
        member: other,
        theyTeachYouWant,
        youTeachTheyWant,
      }
    })
    .filter((m) => m.theyTeachYouWant.length > 0 || m.youTeachTheyWant.length > 0)

  const totalCreditsInDemo = members.reduce((sum, m) => sum + m.credits, 0)
  const totalSkillsOffered = FEATURED_SKILLS.length

  return (
    <>
      {/* 7. Skill Match Finder */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Skill Match Finder"
              title="Complementary peer matches, calculated live."
              subtitle={`Active member: ${activeMember.name}. Comparing what you can teach with what peers want to learn.`}
            />
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <Badge tone="cyan">Teaches: {activeMember.teachSkills.join(', ')}</Badge>
              <Badge tone="ice">Wants: {activeMember.learnSkills.join(', ')}</Badge>
            </div>
          </div>

          <div className="space-y-4">
            {complementaryMatches.length > 0 ? (
              complementaryMatches.map(({ member, theyTeachYouWant, youTeachTheyWant }) => (
                <Card key={member.id} hover className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#35D9FF]/15 font-mono-tech text-xs font-bold text-[#35D9FF]">
                        {member.avatar}
                      </span>
                      <div>
                        <div className="font-display text-sm font-bold text-[#F5F8FC]">
                          {member.name}
                        </div>
                        <div className="text-xs text-[#8FA6B9]">{member.role}</div>
                      </div>
                    </div>
                    <GitCompareArrows className="h-4 w-4 text-[#35D9FF]" />
                  </div>
                  <p className="text-xs text-[#9BEFFF]">
                    {theyTeachYouWant.length > 0 && `Can teach you ${theyTeachYouWant.join(', ')}. `}
                    {youTeachTheyWant.length > 0 && `Wants to learn ${youTeachTheyWant.join(', ')} from you.`}
                  </p>
                </Card>
              ))
            ) : (
              <Card>
                <p className="text-sm text-[#8FA6B9]">
                  Switch demo members in the top bar to explore complementary skill matches.
                </p>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* 8. Community Impact Statistics */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Community Impact"
          title="Live demo network metrics"
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <Card className="text-center">
            <div className="font-display text-4xl font-extrabold text-[#35D9FF]">
              {members.length}
            </div>
            <div className="mt-2 text-xs uppercase tracking-wider text-[#8FA6B9]">
              Active Demo Members
            </div>
          </Card>
          <Card className="text-center">
            <div className="font-display text-4xl font-extrabold text-[#F5F8FC]">
              {totalSkillsOffered}
            </div>
            <div className="mt-2 text-xs uppercase tracking-wider text-[#8FA6B9]">
              Featured Skill Offers
            </div>
          </Card>
          <Card className="text-center">
            <div className="font-display text-4xl font-extrabold text-[#9BEFFF]">
              {totalCreditsInDemo}
            </div>
            <div className="mt-2 text-xs uppercase tracking-wider text-[#8FA6B9]">
              Circulating Demo Credits
            </div>
          </Card>
        </div>
      </section>

      {/* 9. Member Testimonials (Clearly Labelled Demo Content) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Member Stories (Demo Content)"
            title="How peers exchange knowledge"
          />
          <Badge tone="muted">Sample Demo Testimonials</Badge>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <p className="text-sm leading-relaxed text-[#F5F8FC]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-[#9BEFFF]/10 pt-3">
                <div className="font-display text-sm font-bold text-[#F5F8FC]">
                  {item.author}
                </div>
                <div className="text-xs text-[#8FA6B9]">{item.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 10. Final Call To Action */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Card className="relative overflow-hidden p-10 sm:p-14 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(53,217,255,0.2),transparent_65%)]" />
          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#35D9FF]/40 bg-[#071522] text-[#35D9FF] shadow-[0_0_30px_rgba(53,217,255,0.28)]">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F8FC] sm:text-4xl">
              Ready to trade your first skill?
            </h2>
            <p className="mt-3 text-sm text-[#8FA6B9] sm:text-base">
              Start with 10 demo credits. Book a session in the marketplace or publish your own offer in Mentor Desk.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/marketplace" size="lg">
                EXPLORE MARKETPLACE
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/how-it-works" variant="secondary" size="lg">
                <Sparkles className="h-4 w-4" />
                HOW IT WORKS
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </>
  )
}
