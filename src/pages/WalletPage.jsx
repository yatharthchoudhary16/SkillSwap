import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, Coins, RotateCcw } from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'

const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    type: 'credit',
    title: 'Initial Demo Balance',
    detail: 'Starting platform credits',
    amount: 10,
    date: 'Today',
  },
  {
    id: 'tx-2',
    type: 'debit',
    title: 'Booked: UI/UX Design Systems & Figma',
    detail: 'Mentor: Elena Vance',
    amount: -4,
    date: 'Today',
  },
  {
    id: 'tx-3',
    type: 'refund',
    title: 'Refund: Portrait Photography (>2h notice)',
    detail: '100% full refund',
    amount: 2,
    date: 'Yesterday',
  },
  {
    id: 'tx-4',
    type: 'credit',
    title: 'Completed Teaching: Python Automation',
    detail: 'Learner: Kian Kapoor',
    amount: 3,
    date: '2 days ago',
  },
]

export function WalletPage() {
  const { activeMember, transactions } = useDemo()
  const prefersReducedMotion = useReducedMotion()

  const memberTxs = transactions.filter((t) => t.memberId === activeMember.id)
  const earned = memberTxs.filter((t) => t.amount > 0).reduce(
    (sum, t) => sum + t.amount,
    0
  )
  const spent = memberTxs.filter((t) => t.amount < 0).reduce(
    (sum, t) => sum + Math.abs(t.amount),
    0
  )
  const refunds = memberTxs.filter((t) => t.type === 'refund')

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Wallet & Ledger"
        title="Your SkillSwap Credit Vault"
        subtitle="Every booking, completion reward, and refund is recorded transparently."
      />

      {/* Top Grid: 3D Metallic Coin + Balance + Stats */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center justify-center py-10 text-center">
          <motion.div
            animate={prefersReducedMotion ? {} : { rotateY: [0, 18, 0, -18, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#35D9FF]/60 bg-gradient-to-br from-[#9BEFFF]/30 via-[#102A40] to-[#071522] shadow-[0_0_45px_rgba(53,217,255,0.3)]"
          >
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#35D9FF]/40 bg-[#071522]/85">
              <Coins className="h-7 w-7 text-[#35D9FF]" />
              <span className="font-mono-tech mt-1 text-xs font-bold tracking-widest text-[#9BEFFF]">
                CR
              </span>
            </div>
          </motion.div>
          <div className="mt-6 text-xs font-mono-tech uppercase tracking-widest text-[#8FA6B9]">
            Current Balance
          </div>
          <div className="font-display mt-1 text-5xl font-extrabold text-[#F5F8FC]">
            {activeMember.credits}{' '}
            <span className="text-2xl text-[#35D9FF]">CR</span>
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <Badge tone="success">Credits Earned</Badge>
            <div className="font-display mt-4 text-4xl font-bold text-[#F5F8FC]">
              +{earned} CR
            </div>
            <p className="mt-2 text-xs text-[#8FA6B9]">
              Includes starting allocation, teaching rewards, and refunds.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-emerald-300">
            <ArrowDownLeft className="h-4 w-4" />
            Mentors earn credits upon session completion
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <Badge tone="cyan">Credits Spent</Badge>
            <div className="font-display mt-4 text-4xl font-bold text-[#F5F8FC]">
              -{spent} CR
            </div>
            <p className="mt-2 text-xs text-[#8FA6B9]">
              Invested in 1-on-1 peer learning sessions.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-[#9BEFFF]">
            <ArrowUpRight className="h-4 w-4" />
            Full refund if cancelled 2+ hours before start
          </div>
        </Card>
      </div>

      {/* Transaction & Refund History */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-[#F5F8FC]">
            Transaction History
          </h2>
          <div className="mt-5 divide-y divide-[#9BEFFF]/10">
            {memberTxs.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div>
                  <div className="text-sm font-semibold text-[#F5F8FC]">{tx.title}</div>
                  <div className="text-xs text-[#8FA6B9]">
                    {tx.detail} • {tx.date}
                  </div>
                </div>
                <span
                  className={`font-mono-tech text-sm font-bold ${
                    tx.amount > 0 ? 'text-emerald-300' : 'text-[#9BEFFF]'
                  }`}
                >
                  {tx.amount > 0 ? `+${tx.amount}` : tx.amount} CR
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4 text-[#35D9FF]" />
            <h2 className="font-display text-xl font-bold text-[#F5F8FC]">
              Refund History
            </h2>
          </div>
          <div className="mt-5 space-y-3">
            {refunds.map((r) => (
              <div
                key={r.id}
                className="rounded-xl border border-[#9BEFFF]/15 bg-[#071522]/60 p-3.5"
              >
                <div className="text-xs font-semibold text-[#F5F8FC]">{r.title}</div>
                <div className="mt-1 flex items-center justify-between text-xs text-[#8FA6B9]">
                  <span>{r.detail}</span>
                  <span className="font-mono-tech font-bold text-emerald-300">
                    +{r.amount} CR
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
