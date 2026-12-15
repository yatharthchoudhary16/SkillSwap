import { Award, CheckCircle2, Star } from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'

const ACHIEVEMENTS = [
  { id: 'a1', title: 'First Session Completed', desc: 'Completed your first peer exchange', unlocked: true },
  { id: 'a2', title: 'First Skill Taught', desc: 'Shared knowledge with a peer', unlocked: true },
  { id: 'a3', title: 'First Skill Learned', desc: 'Booked and attended a session', unlocked: true },
  { id: 'a4', title: '5-Star Mentor', desc: 'Received a 5.0 rating from a learner', unlocked: false },
]

export function ProfilePage() {
  const { activeMember, bookings } = useDemo()
  const completed = bookings.filter((b) => b.status === 'COMPLETED')
  const taught = completed.some((b) => b.mentorId === activeMember.id)
  const learned = completed.some((b) => b.learnerId === activeMember.id)
  const fiveStar = completed.some((b) => b.mentorId === activeMember.id && b.rating === 5)

  const dynamicAchievements = [
    { id: 'a1', title: 'First Session Completed', desc: 'Completed your first peer exchange', unlocked: taught || learned },
    { id: 'a2', title: 'First Skill Taught', desc: 'Shared knowledge with a peer', unlocked: taught },
    { id: 'a3', title: 'First Skill Learned', desc: 'Booked and attended a session', unlocked: learned },
    { id: 'a4', title: '5-Star Mentor', desc: 'Received a 5.0 rating from a learner', unlocked: fiveStar },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      {/* Member Header */}
      <Card className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#35D9FF]/45 bg-[#102A40] font-mono-tech text-xl font-bold text-[#35D9FF] shadow-[0_0_24px_rgba(53,217,255,0.22)]">
            {activeMember.avatar}
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#F5F8FC] sm:text-3xl">
              {activeMember.name}
            </h1>
            <p className="text-sm text-[#8FA6B9]">{activeMember.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge tone="cyan">
            <Star className="h-3.5 w-3.5 fill-[#35D9FF]" />
            4.9 Avg Rating
          </Badge>
          <Badge tone="ice">{activeMember.credits} CR</Badge>
        </div>
      </Card>

      {/* Skill DNA Constellation */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="relative overflow-hidden">
          <SectionHeader
            eyebrow="Skill DNA"
            title="Teaching & Learning Constellation"
          />
          <div className="relative mt-6 h-64 rounded-2xl border border-[#9BEFFF]/15 bg-[#071522]/80 p-4">
            <svg className="h-full w-full" viewBox="0 0 400 220" aria-label="Skill DNA Constellation">
              <line x1="200" y1="110" x2="90" y2="55" stroke="rgba(53,217,255,0.45)" strokeWidth="1.5" />
              <line x1="200" y1="110" x2="95" y2="165" stroke="rgba(53,217,255,0.45)" strokeWidth="1.5" />
              <line x1="200" y1="110" x2="310" y2="55" stroke="rgba(155,239,255,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="200" y1="110" x2="305" y2="165" stroke="rgba(155,239,255,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="200" cy="110" r="18" fill="#102A40" stroke="#35D9FF" strokeWidth="2" />
              <text x="200" y="114" textAnchor="middle" fill="#F5F8FC" fontSize="10" fontWeight="bold">
                {activeMember.avatar}
              </text>
              {activeMember.teachSkills.slice(0, 2).map((s, i) => (
                <g key={s} transform={`translate(${i === 0 ? 90 : 95}, ${i === 0 ? 55 : 165})`}>
                  <circle r="10" fill="#35D9FF" opacity="0.25" />
                  <circle r="5" fill="#35D9FF" />
                  <text y="22" textAnchor="middle" fill="#35D9FF" fontSize="11">{s}</text>
                </g>
              ))}
              {activeMember.learnSkills.slice(0, 2).map((s, i) => (
                <g key={s} transform={`translate(${i === 0 ? 310 : 305}, ${i === 0 ? 55 : 165})`}>
                  <circle r="10" fill="#9BEFFF" opacity="0.2" />
                  <circle r="5" fill="#9BEFFF" />
                  <text y="22" textAnchor="middle" fill="#9BEFFF" fontSize="11">{s}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-lg font-bold text-[#F5F8FC]">Skills I Can Teach</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeMember.teachSkills.map((s) => (
                <Badge key={s} tone="cyan">{s}</Badge>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-lg font-bold text-[#F5F8FC]">Skills I Want to Learn</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeMember.learnSkills.map((s) => (
                <Badge key={s} tone="ice">{s}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Achievements */}
      <section>
        <SectionHeader eyebrow="Achievements" title="Unlocked Milestones" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dynamicAchievements.map((a) => (
            <Card key={a.id} className={a.unlocked ? 'border-[#35D9FF]/35' : 'opacity-65'}>
              <div className="flex items-center gap-2">
                {a.unlocked ? (
                  <CheckCircle2 className="h-5 w-5 text-[#35D9FF]" />
                ) : (
                  <Award className="h-5 w-5 text-[#8FA6B9]" />
                )}
                <span className="font-display text-sm font-bold text-[#F5F8FC]">{a.title}</span>
              </div>
              <p className="mt-2 text-xs text-[#8FA6B9]">{a.desc}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
