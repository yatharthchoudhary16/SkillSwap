const TONES = {
  cyan: 'bg-[#35D9FF]/12 text-[#35D9FF] border-[#35D9FF]/30',
  ice: 'bg-[#9BEFFF]/10 text-[#9BEFFF] border-[#9BEFFF]/25',
  muted: 'bg-[#102A40]/80 text-[#8FA6B9] border-[#8FA6B9]/20',
  success: 'bg-emerald-400/12 text-emerald-300 border-emerald-400/30',
  warning: 'bg-amber-400/12 text-amber-300 border-amber-400/30',
  danger: 'bg-rose-400/12 text-rose-300 border-rose-400/30',
}

export function Badge({ children, tone = 'cyan', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${
        TONES[tone] || TONES.cyan
      } ${className}`}
    >
      {children}
    </span>
  )
}
