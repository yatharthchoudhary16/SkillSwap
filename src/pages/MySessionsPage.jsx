import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Calendar,
  CheckCircle2,
  Clock,
  Coins,
  Search,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'

const INITIAL_SESSIONS = [
  {
    id: 'ses-1',
    skillId: '2',
    skillTitle: 'UI/UX Design Systems & Figma',
    mentorName: 'Elena Vance',
    roleLabel: 'Learning',
    dateLabel: 'Tomorrow',
    timeLabel: '11:30 AM',
    durationMins: 45,
    credits: 4,
    status: 'UPCOMING', // BOOKED | CONFIRMED | UPCOMING | COMPLETED | CANCELLED
    rating: null,
  },
  {
    id: 'ses-2',
    skillId: '1',
    skillTitle: 'Python for Real-World Automation',
    mentorName: 'Aarav Mehta',
    roleLabel: 'Teaching',
    dateLabel: '2 days ago',
    timeLabel: '4:30 PM',
    durationMins: 60,
    credits: 3,
    status: 'COMPLETED',
    rating: 5,
  },
  {
    id: 'ses-3',
    skillId: '4',
    skillTitle: 'Portrait & Editorial Photography',
    mentorName: 'Sana Qureshi',
    roleLabel: 'Learning',
    dateLabel: 'Yesterday',
    timeLabel: '5:00 PM',
    durationMins: 50,
    credits: 2,
    status: 'CANCELLED',
    rating: null,
  },
]

const JOURNEY_STAGES = ['BOOKED', 'CONFIRMED', 'UPCOMING', 'COMPLETED']

export function MySessionsPage() {
  const prefersReducedMotion = useReducedMotion()
  const { activeMember, bookings, cancelBooking, rateBooking } = useDemo()
  const sessions = bookings
    .filter((b) => b.learnerId === activeMember.id || b.mentorId === activeMember.id)
    .map((b) => ({
      ...b,
      roleLabel: b.mentorId === activeMember.id ? 'Teaching' : 'Learning',
      dateLabel: b.slotLabel.split('•')[0]?.trim() || 'Scheduled',
      timeLabel: b.slotLabel.split('•')[1]?.trim() || b.slotLabel,
    }))
  const [activeTab, setActiveTab] = useState('UPCOMING')
  const [search, setSearch] = useState('')
  const [selectedJourneyId, setSelectedJourneyId] = useState(sessions[0]?.id || '')

  const upcomingSessions = sessions.filter((s) =>
    ['BOOKED', 'CONFIRMED', 'UPCOMING'].includes(s.status)
  )
  const completedSessions = sessions.filter((s) => s.status === 'COMPLETED')
  const cancelledSessions = sessions.filter((s) => s.status === 'CANCELLED')

  const nextSession = upcomingSessions[0] || null
  const journeySession =
    sessions.find((s) => s.id === selectedJourneyId) || sessions[0]

  const totalLearningHours = (
    completedSessions.reduce((sum, s) => sum + s.durationMins, 0) / 60
  ).toFixed(1)
  const totalCreditsExchanged = sessions
    .filter((s) => s.status !== 'CANCELLED')
    .reduce((sum, s) => sum + s.credits, 0)

  const tabSessions = useMemo(() => {
    const base =
      activeTab === 'UPCOMING'
        ? upcomingSessions
        : activeTab === 'COMPLETED'
          ? completedSessions
          : cancelledSessions
    const q = search.trim().toLowerCase()
    if (!q) return base
    return base.filter(
      (s) =>
        s.skillTitle.toLowerCase().includes(q) ||
        s.mentorName.toLowerCase().includes(q)
    )
  }, [activeTab, search, upcomingSessions, completedSessions, cancelledSessions])

  const handleCancel = (id) => {
    cancelBooking(id)
  }

  const handleRate = (id, stars) => {
    rateBooking(id, stars)
  }

  const stageIndex = JOURNEY_STAGES.indexOf(journeySession?.status)

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
      {/* SECTION 01 — CINEMATIC INTRODUCTION */}
      <section className="grid items-center gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Badge tone="cyan">Session Command Center</Badge>
          <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-[#F5F8FC] sm:text-5xl">
            YOUR TIME. <span className="text-[#35D9FF]">YOUR GROWTH.</span>
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#8FA6B9]">
            Every session brings you one step closer to mastering something new.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#9BEFFF]/15 bg-[#102A40]/70 px-4 py-2 text-xs text-[#9BEFFF]">
            <Calendar className="h-3.5 w-3.5 text-[#35D9FF]" />
            {upcomingSessions.length} upcoming session{upcomingSessions.length === 1 ? '' : 's'} scheduled
          </div>
        </div>

        <Card className="flex flex-col items-center justify-center py-8 text-center">
          <motion.div
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[#35D9FF]/50 bg-[#071522]/80 shadow-[0_0_32px_rgba(53,217,255,0.22)]"
          >
            <Clock className="h-9 w-9 text-[#35D9FF]" />
          </motion.div>
          <div className="mt-4 font-mono-tech text-xs uppercase tracking-widest text-[#9BEFFF]">
            Time-Network Sync
          </div>
        </Card>
      </section>

      {/* SECTION 02 — SESSION OVERVIEW */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Upcoming Sessions', value: upcomingSessions.length },
          { label: 'Completed Sessions', value: completedSessions.length },
          { label: 'Learning Hours', value: `${totalLearningHours}h` },
          { label: 'Credits Exchanged', value: `${totalCreditsExchanged} CR` },
        ].map((metric) => (
          <Card key={metric.label}>
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#8FA6B9]">
              {metric.label}
            </div>
            <div className="font-display mt-2 text-3xl font-extrabold text-[#F5F8FC]">
              {metric.value}
            </div>
          </Card>
        ))}
      </section>

      {/* SECTION 03 — NEXT SESSION SPOTLIGHT */}
      <section>
        <SectionHeader
          eyebrow="Next Session Spotlight"
          title="Up next on your calendar"
        />
        {nextSession ? (
          <Card className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-center border-[#35D9FF]/35">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="cyan">{nextSession.status}</Badge>
                <Badge tone="ice">{nextSession.roleLabel}</Badge>
              </div>
              <h3 className="font-display mt-3 text-2xl font-bold text-[#F5F8FC]">
                {nextSession.skillTitle}
              </h3>
              <p className="mt-1 text-sm text-[#8FA6B9]">
                with <span className="text-[#F5F8FC] font-medium">{nextSession.mentorName}</span> •{' '}
                {nextSession.dateLabel} at {nextSession.timeLabel} ({nextSession.durationMins} min)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-[#35D9FF]/30 bg-[#071522]/80 px-4 py-2 text-center">
                <div className="text-[10px] font-mono-tech uppercase text-[#8FA6B9]">Cost</div>
                <div className="font-mono-tech text-sm font-bold text-[#35D9FF]">
                  {nextSession.credits} CR
                </div>
              </div>
              <Button to={`/skills/${nextSession.skillId}`} variant="secondary" size="sm">
                View Details
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCancel(nextSession.id)}
              >
                Cancel Session
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="mt-6 text-center py-10">
            <p className="text-sm text-[#8FA6B9]">
              No upcoming sessions scheduled. Explore the marketplace to book one.
            </p>
            <Button to="/marketplace" size="sm" className="mt-4">
              Explore Skills
            </Button>
          </Card>
        )}
      </section>

      {/* SECTION 04 — SESSION JOURNEY TIMELINE */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Session Journey Timeline"
            title="Live booking progression"
          />
          <select
            value={journeySession?.id || ''}
            onChange={(e) => setSelectedJourneyId(e.target.value)}
            aria-label="Select session for timeline"
            className="rounded-full border border-[#9BEFFF]/20 bg-[#102A40]/80 px-4 py-2 text-xs text-[#F5F8FC] focus:border-[#35D9FF] focus:outline-none"
          >
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.skillTitle} ({s.status})
              </option>
            ))}
          </select>
        </div>

        {journeySession && (
          <Card className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BEFFF]/10 pb-4">
              <div>
                <div className="font-display text-lg font-bold text-[#F5F8FC]">
                  {journeySession.skillTitle}
                </div>
                <div className="text-xs text-[#8FA6B9]">
                  {journeySession.mentorName} • {journeySession.dateLabel} at{' '}
                  {journeySession.timeLabel}
                </div>
              </div>
              {journeySession.status === 'CANCELLED' ? (
                <Badge tone="danger">CANCELLED</Badge>
              ) : (
                <Badge tone="cyan">{journeySession.status}</Badge>
              )}
            </div>

            {journeySession.status === 'CANCELLED' ? (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-300">
                <XCircle className="h-5 w-5 shrink-0" />
                <span>
                  This session was cancelled and will not continue through the normal completion journey.
                </span>
              </div>
            ) : (
              <div className="mt-8 grid gap-4 sm:grid-cols-4">
                {JOURNEY_STAGES.map((stage, idx) => {
                  const isDone = idx < stageIndex
                  const isCurrent = idx === stageIndex
                  return (
                    <div key={stage} className="relative flex flex-col items-start">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${
                            isDone || isCurrent
                              ? 'border-[#35D9FF] bg-[#35D9FF]/20 text-[#35D9FF] shadow-[0_0_16px_rgba(53,217,255,0.35)]'
                              : 'border-[#8FA6B9]/30 bg-[#071522] text-[#8FA6B9]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span
                          className={`font-mono-tech text-xs font-semibold ${
                            isCurrent
                              ? 'text-[#35D9FF]'
                              : isDone
                                ? 'text-[#F5F8FC]'
                                : 'text-[#8FA6B9]'
                          }`}
                        >
                          {stage}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </Card>
        )}
      </section>

      {/* SECTION 05 — ALL SESSIONS */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {['UPCOMING', 'COMPLETED', 'CANCELLED'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#35D9FF] text-[#071522]'
                    : 'border border-[#9BEFFF]/15 bg-[#102A40]/60 text-[#8FA6B9] hover:text-[#F5F8FC]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8FA6B9]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter sessions..."
              className="w-full rounded-full border border-[#9BEFFF]/20 bg-[#102A40]/70 py-2 pl-9 pr-4 text-xs text-[#F5F8FC] placeholder-[#8FA6B9] focus:border-[#35D9FF] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {tabSessions.length === 0 ? (
            <Card className="md:col-span-2 text-center py-10">
              <p className="text-sm text-[#8FA6B9]">No sessions in this view.</p>
            </Card>
          ) : (
            tabSessions.map((s) => (
              <Card key={s.id} className="flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F5F8FC]">
                      {s.skillTitle}
                    </h3>
                    <p className="mt-1 text-xs text-[#8FA6B9]">
                      {s.mentorName} • {s.dateLabel} at {s.timeLabel}
                    </p>
                  </div>
                  <Badge
                    tone={
                      s.status === 'COMPLETED'
                        ? 'success'
                        : s.status === 'CANCELLED'
                          ? 'danger'
                          : 'cyan'
                    }
                  >
                    {s.status}
                  </Badge>
                </div>

                <div className="flex items-center justify-between border-t border-[#9BEFFF]/10 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#9BEFFF]">
                    <Coins className="h-3.5 w-3.5 text-[#35D9FF]" />
                    {s.credits} CR
                  </span>

                  {s.status === 'UPCOMING' && (
                    <button
                      type="button"
                      onClick={() => handleCancel(s.id)}
                      className="text-rose-300 hover:underline cursor-pointer"
                    >
                      Cancel Session
                    </button>
                  )}

                  {s.status === 'COMPLETED' && (
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleRate(s.id, star)}
                          aria-label={`Rate ${star} stars`}
                          className="cursor-pointer"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              (s.rating || 0) >= star
                                ? 'fill-[#35D9FF] text-[#35D9FF]'
                                : 'text-[#8FA6B9]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>
      </section>

      {/* SECTION 06 — LEARNING JOURNEY */}
      <section>
        <SectionHeader
          eyebrow="Learning Journey"
          title="Connected skill milestones"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { title: 'First Skill Learned', desc: 'Booked UI/UX Design Systems', active: true },
            { title: 'First Skill Taught', desc: 'Completed Python Automation', active: true },
            { title: '5-Session Milestone', desc: 'Complete 5 total exchanges', active: false },
          ].map((m) => (
            <Card key={m.title} className="flex items-start gap-3">
              {m.active ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#35D9FF]" />
              ) : (
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#8FA6B9]" />
              )}
              <div>
                <div className="font-display text-sm font-bold text-[#F5F8FC]">{m.title}</div>
                <div className="mt-1 text-xs text-[#8FA6B9]">{m.desc}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
