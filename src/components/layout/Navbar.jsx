import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Bell, ChevronDown, Coins, Menu, RotateCcw, Sparkles, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/sessions', label: 'My Sessions' },
  { to: '/mentor', label: 'Mentor Desk' },
  { to: '/wallet', label: 'Wallet' },
  { to: '/profile', label: 'Profile' },
  { to: '/how-it-works', label: 'How It Works' },
]

export function Navbar() {
  const {
    members,
    activeMember,
    setActiveMemberId,
    notifications,
    markAllNotificationsRead,
    resetDemoData,
  } = useDemo()

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [memberMenuOpen, setMemberMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#9BEFFF]/15 bg-[#071522]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-[#071522]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#35D9FF]/40 bg-[#102A40] text-[#35D9FF] shadow-[0_0_18px_rgba(53,217,255,0.22)] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#F5F8FC]">
              Skill<span className="text-[#35D9FF]">Swap</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-[#35D9FF]/15 text-[#35D9FF] border border-[#35D9FF]/35 shadow-[0_0_14px_rgba(53,217,255,0.18)]'
                    : 'text-[#8FA6B9] hover:text-[#F5F8FC] hover:bg-[#102A40]/60 border border-transparent'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Live Credit Balance */}
          <Link
            to="/wallet"
            className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#35D9FF]/30 bg-[#102A40]/80 px-3 py-1.5 text-xs font-semibold text-[#F5F8FC] transition-colors hover:border-[#35D9FF]"
            title="Live credit balance"
          >
            <Coins className="h-3.5 w-3.5 text-[#35D9FF]" />
            <span>{activeMember.credits}</span>
            <span className="text-[#8FA6B9] font-normal">CR</span>
          </Link>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev)
                setMemberMenuOpen(false)
              }}
              className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#9BEFFF]/15 bg-[#102A40]/70 text-[#8FA6B9] transition-colors hover:border-[#35D9FF]/45 hover:text-[#F5F8FC] cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#35D9FF] text-[10px] font-bold text-[#071522]">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="glass-panel absolute right-0 mt-2 w-72 rounded-2xl p-3 shadow-2xl">
                <div className="mb-2 flex items-center justify-between border-b border-[#9BEFFF]/10 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9BEFFF]">
                    Notifications
                  </span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-[11px] text-[#35D9FF] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-xl p-2.5 text-xs ${
                        n.read ? 'bg-[#071522]/40 text-[#8FA6B9]' : 'bg-[#35D9FF]/10 text-[#F5F8FC]'
                      }`}
                    >
                      <div className="font-semibold">{n.title}</div>
                      <div className="mt-0.5 text-[11px] opacity-85">{n.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Demo Member Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMemberMenuOpen((prev) => !prev)
                setNotifOpen(false)
              }}
              className="flex items-center gap-2 rounded-full border border-[#9BEFFF]/15 bg-[#102A40]/80 py-1 pl-1.5 pr-2.5 text-xs text-[#F5F8FC] transition-colors hover:border-[#35D9FF]/45 cursor-pointer"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#35D9FF]/20 font-mono-tech text-[11px] font-semibold text-[#35D9FF]">
                {activeMember.avatar}
              </span>
              <span className="hidden md:inline max-w-[96px] truncate font-medium">
                {activeMember.name}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#8FA6B9]" />
            </button>

            {memberMenuOpen && (
              <div className="glass-panel absolute right-0 mt-2 w-60 rounded-2xl p-2 shadow-2xl">
                <div className="px-2.5 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-[#8FA6B9]">
                  Switch Demo Member
                </div>
                {members.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setActiveMemberId(m.id)
                      setMemberMenuOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                      m.id === activeMember.id
                        ? 'bg-[#35D9FF]/15 text-[#35D9FF]'
                        : 'text-[#F5F8FC] hover:bg-[#102A40]/80'
                    }`}
                  >
                    <div>
                      <div className="font-semibold">{m.name}</div>
                      <div className="text-[11px] text-[#8FA6B9]">{m.role}</div>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#9BEFFF]">
                      {m.credits} CR
                    </span>
                  </button>
                ))}
                <div className="mt-1 border-t border-[#9BEFFF]/10 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoData()
                      setMemberMenuOpen(false)
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs text-rose-300 hover:bg-rose-400/10 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Demo Data
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ROLL NO. 2601030019 Badge */}
          <div
            className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#35D9FF]/40 bg-[#071522]/90 px-2.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider text-[#F5F8FC] shadow-[0_0_16px_rgba(53,217,255,0.16)]"
            aria-label="Roll Number 2601030019"
          >
            <span>ROLL NO.</span>
            <span className="text-[#35D9FF]">2601030019</span>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#9BEFFF]/15 bg-[#102A40]/70 text-[#F5F8FC] lg:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#9BEFFF]/10 bg-[#071522]/95 px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#35D9FF]/15 text-[#35D9FF]'
                      : 'text-[#8FA6B9] hover:bg-[#102A40]/60 hover:text-[#F5F8FC]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
