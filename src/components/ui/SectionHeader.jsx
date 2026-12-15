export function SectionHeader({ eyebrow, title, subtitle, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="font-mono-tech mb-3 text-xs uppercase tracking-[0.24em] text-[#35D9FF]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FC] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#8FA6B9]">{subtitle}</p>
      )}
    </div>
  )
}
