import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-[#9BEFFF]/12 bg-[#071522]/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#35D9FF]/35 bg-[#102A40] text-[#35D9FF]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-[#F5F8FC]">
              Skill<span className="text-[#35D9FF]">Swap</span>
            </div>
            <p className="text-xs text-[#8FA6B9]">
              Peer-to-Peer Skill Exchange Platform
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#8FA6B9]">
          <Link to="/marketplace" className="hover:text-[#35D9FF] transition-colors">
            Marketplace
          </Link>
          <Link to="/sessions" className="hover:text-[#35D9FF] transition-colors">
            My Sessions
          </Link>
          <Link to="/mentor" className="hover:text-[#35D9FF] transition-colors">
            Mentor Desk
          </Link>
          <Link to="/how-it-works" className="hover:text-[#35D9FF] transition-colors">
            How It Works
          </Link>
        </div>

        <div className="font-mono-tech text-xs text-[#8FA6B9]">
          ROLL NO. <span className="text-[#35D9FF] font-semibold">19</span>
        </div>
      </div>
    </footer>
  )
}
