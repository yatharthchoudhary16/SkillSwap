import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Coins,
  Sparkles,
  Star,
} from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export function SkillDetailsPage() {
  const { id } = useParams()
  const { activeMember, skills, bookSession } = useDemo()
  const skill = skills.find((s) => s.id === id)

  const [selectedSlotId, setSelectedSlotId] = useState('')
  const [error, setError] = useState('')
  const [confirmedSlot, setConfirmedSlot] = useState(null)

  if (!skill) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#F5F8FC]">Skill Not Found</h1>
        <p className="mt-2 text-sm text-[#8FA6B9]">
          The requested skill offer could not be located.
        </p>
        <Button to="/marketplace" className="mt-6">
          Back to Marketplace
        </Button>
      </div>
    )
  }

  const handleConfirmBooking = () => {
    setError('')
    const slot = skill.slots.find((s) => s.id === selectedSlotId)
    const res = bookSession(skill, slot)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setConfirmedSlot(slot)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#8FA6B9] hover:text-[#35D9FF] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Marketplace
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {/* Left: Skill Artwork, Outcomes, Mentor */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-0 overflow-hidden">
            <div className={`bg-gradient-to-br ${skill.gradient} p-8 sm:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge tone="cyan">{skill.category}</Badge>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071522]/80 px-3 py-1 text-xs font-semibold text-[#F5F8FC]">
                  <Star className="h-3.5 w-3.5 fill-[#35D9FF] text-[#35D9FF]" />
                  {skill.rating.toFixed(1)} ({skill.reviewsCount} reviews)
                </span>
              </div>
              <h1 className="font-display mt-5 text-3xl font-extrabold text-[#F5F8FC] sm:text-4xl">
                {skill.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9BEFFF]/90 sm:text-base">
                {skill.description}
              </p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#9BEFFF]/10 border-t border-[#9BEFFF]/10 bg-[#071522]/50 text-center">
              <div className="p-4">
                <div className="text-[11px] font-mono-tech uppercase text-[#8FA6B9]">Duration</div>
                <div className="mt-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#F5F8FC]">
                  <Clock className="h-4 w-4 text-[#35D9FF]" />
                  {skill.duration}
                </div>
              </div>
              <div className="p-4">
                <div className="text-[11px] font-mono-tech uppercase text-[#8FA6B9]">Cost</div>
                <div className="mt-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#F5F8FC]">
                  <Coins className="h-4 w-4 text-[#35D9FF]" />
                  {skill.credits} Credits
                </div>
              </div>
              <div className="p-4">
                <div className="text-[11px] font-mono-tech uppercase text-[#8FA6B9]">Format</div>
                <div className="mt-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#F5F8FC]">
                  <Sparkles className="h-4 w-4 text-[#35D9FF]" />
                  1-on-1 Live
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-xl font-bold text-[#F5F8FC]">
              What You&apos;ll Learn
            </h2>
            <ul className="mt-4 space-y-3">
              {skill.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm text-[#8FA6B9]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35D9FF]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#35D9FF]/40 bg-[#102A40] font-mono-tech text-sm font-bold text-[#35D9FF]">
                {skill.mentorInitials}
              </div>
              <div>
                <div className="text-xs font-mono-tech uppercase text-[#35D9FF]">Mentor</div>
                <div className="font-display text-lg font-bold text-[#F5F8FC]">
                  {skill.mentorName}
                </div>
                <div className="text-xs text-[#8FA6B9]">{skill.mentorRole}</div>
              </div>
            </div>
            <Badge tone="ice">Verified Peer</Badge>
          </Card>
        </div>

        {/* Right: Booking Panel */}
        <div>
          <Card className="sticky top-24">
            <h2 className="font-display text-xl font-bold text-[#F5F8FC]">
              Book This Session
            </h2>
            <p className="mt-1 text-xs text-[#8FA6B9]">
              Booking as <span className="text-[#F5F8FC] font-semibold">{activeMember.name}</span> ({activeMember.credits} CR available)
            </p>

            <div className="mt-5">
              <div className="text-xs font-mono-tech uppercase tracking-wider text-[#9BEFFF]">
                Select Available Slot
              </div>
              <div className="mt-3 space-y-2.5">
                {skill.slots.map((slot) => {
                  const active = selectedSlotId === slot.id
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => {
                        setSelectedSlotId(slot.id)
                        setError('')
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#35D9FF] bg-[#35D9FF]/15 text-[#F5F8FC] shadow-[0_0_16px_rgba(53,217,255,0.2)]'
                          : 'border-[#9BEFFF]/15 bg-[#071522]/60 text-[#8FA6B9] hover:border-[#35D9FF]/40 hover:text-[#F5F8FC]'
                      }`}
                    >
                      <span>{slot.label}</span>
                      <CalendarCheck
                        className={`h-4 w-4 ${active ? 'text-[#35D9FF]' : 'text-[#8FA6B9]'}`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3.5 py-2.5 text-xs text-rose-300">
                {error}
              </div>
            )}

            {confirmedSlot ? (
              <div className="mt-5 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Slot Selected &amp; Validated
                </div>
                <p className="mt-1.5 text-xs text-[#F5F8FC]">
                  {skill.title} — {confirmedSlot.label} ({skill.credits} CR).
                </p>
                <Button to="/sessions" variant="secondary" size="sm" className="mt-3 w-full">
                  Go to My Sessions
                </Button>
              </div>
            ) : (
              <Button onClick={handleConfirmBooking} className="mt-6 w-full" size="lg">
                Confirm Booking ({skill.credits} CR)
              </Button>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
