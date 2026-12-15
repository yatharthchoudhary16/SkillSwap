import { useState } from 'react'
import { Calendar, CheckCircle2, Coins, Plus } from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'

const INITIAL_OFFERS = [
  { id: 'mo-1', title: 'Python for Real-World Automation', credits: 3, duration: '60 min', active: true },
  { id: 'mo-2', title: 'System Design for Frontend Apps', credits: 4, duration: '60 min', active: true },
]

const INITIAL_REQUESTS = [
  { id: 'req-1', learner: 'Elena Vance', skill: 'Python for Real-World Automation', slot: 'Tomorrow • 4:30 PM', credits: 3, status: 'PENDING' },
  { id: 'req-2', learner: 'Kian Kapoor', skill: 'System Design for Frontend Apps', slot: 'Fri • 5:30 PM', credits: 4, status: 'CONFIRMED' },
]

export function MentorDeskPage() {
  const { activeMember, skills, bookings, advanceBookingStatus, addSkillOffer } = useDemo()
  const myOffers = skills.filter((s) => s.mentorId === activeMember.id)
  const requests = bookings.filter((b) => b.mentorId === activeMember.id)
  const [newTitle, setNewTitle] = useState('')
  const [newCredits, setNewCredits] = useState(3)

  const completedCount = requests.filter((r) => r.status === 'COMPLETED').length
  const earnedCredits = requests
    .filter((r) => r.status === 'COMPLETED')
    .reduce((sum, r) => sum + r.credits, 0)

  const handleAddOffer = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    addSkillOffer(newTitle.trim(), newCredits)
    setNewTitle('')
  }

  const updateRequestStatus = (id, status) => {
    advanceBookingStatus(id, status)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Mentor Desk"
        title={`Welcome, ${activeMember.name}`}
        subtitle="Manage your skill offers, confirm incoming requests, and complete sessions to earn credits."
      />

      {/* Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active Offers', value: myOffers.length },
          { label: 'Incoming Requests', value: requests.filter((r) => r.status !== 'COMPLETED').length },
          { label: 'Completed Sessions', value: completedCount },
          { label: 'Credits Earned', value: `${earnedCredits} CR` },
        ].map((stat) => (
          <Card key={stat.label}>
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#8FA6B9]">{stat.label}</div>
            <div className="font-display mt-2 text-3xl font-extrabold text-[#F5F8FC]">{stat.value}</div>
          </Card>
        ))}
      </div>

      {/* Offers + Add Offer */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-[#F5F8FC]">My Skill Offers</h2>
          <div className="mt-4 space-y-3">
            {myOffers.map((offer) => (
              <div key={offer.id} className="flex items-center justify-between rounded-xl border border-[#9BEFFF]/15 bg-[#071522]/60 p-4">
                <div>
                  <div className="font-semibold text-sm text-[#F5F8FC]">{offer.title}</div>
                  <div className="mt-1 text-xs text-[#8FA6B9]">{offer.duration} • {offer.credits} CR</div>
                </div>
                <Badge tone="cyan">Active</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-xl font-bold text-[#F5F8FC]">Publish New Offer</h2>
          <form onSubmit={handleAddOffer} className="mt-4 space-y-4">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Skill title..."
              className="w-full rounded-xl border border-[#9BEFFF]/20 bg-[#071522]/70 px-3.5 py-2.5 text-sm text-[#F5F8FC] placeholder-[#8FA6B9] focus:border-[#35D9FF] focus:outline-none"
            />
            <select
              value={newCredits}
              onChange={(e) => setNewCredits(e.target.value)}
              className="w-full rounded-xl border border-[#9BEFFF]/20 bg-[#071522]/70 px-3.5 py-2.5 text-sm text-[#F5F8FC] focus:border-[#35D9FF] focus:outline-none"
            >
              {[1, 2, 3, 4, 5].map((c) => (
                <option key={c} value={c}>{c} Credits</option>
              ))}
            </select>
            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4" />
              Add Skill Offer
            </Button>
          </form>
        </Card>
      </div>

      {/* Incoming Booking Requests & Completion Controls */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#F5F8FC]">Incoming Booking Requests</h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#8FA6B9]">
            <Coins className="h-3.5 w-3.5 text-[#35D9FF]" />
            Credits release upon completion
          </span>
        </div>
        <div className="mt-5 space-y-3">
          {requests.map((req) => (
            <div key={req.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#9BEFFF]/15 bg-[#071522]/60 p-4">
              <div>
                <div className="font-semibold text-sm text-[#F5F8FC]">{req.skillTitle}</div>
                <div className="mt-1 flex items-center gap-2 text-xs text-[#8FA6B9]">
                  <Calendar className="h-3.5 w-3.5 text-[#35D9FF]" />
                  {req.slotLabel} • Learner: {req.learnerName} • {req.credits} CR
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={req.status === 'COMPLETED' ? 'success' : req.status === 'CONFIRMED' ? 'cyan' : 'warning'}>
                  {req.status}
                </Badge>
                {req.status === 'BOOKED' && (
                  <Button size="sm" variant="secondary" onClick={() => updateRequestStatus(req.id, 'CONFIRMED')}>
                    Confirm
                  </Button>
                )}
                {req.status === 'CONFIRMED' && (
                  <Button size="sm" onClick={() => updateRequestStatus(req.id, 'COMPLETED')}>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Completed
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
