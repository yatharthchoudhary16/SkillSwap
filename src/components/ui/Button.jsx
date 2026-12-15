import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-[#35D9FF] text-[#071522] font-semibold hover:bg-[#9BEFFF] shadow-[0_0_24px_rgba(53,217,255,0.32)] hover:shadow-[0_0_32px_rgba(53,217,255,0.5)]',
  secondary:
    'bg-[#102A40]/80 text-[#F5F8FC] border border-[#35D9FF]/35 hover:border-[#35D9FF] hover:bg-[#102A40]',
  ghost:
    'bg-transparent text-[#9BEFFF] hover:bg-[#35D9FF]/10 border border-transparent hover:border-[#35D9FF]/25',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-xs tracking-wider',
  md: 'px-5 py-2.5 text-sm tracking-wide',
  lg: 'px-7 py-3.5 text-sm tracking-wider',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
