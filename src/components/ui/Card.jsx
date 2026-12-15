export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`glass-panel rounded-2xl p-6 ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-1 hover:border-[#35D9FF]/45 hover:shadow-[0_12px_40px_rgba(53,217,255,0.12)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
