import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'
import { HERO_SKILL_NODES } from '../../data/homeData'

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14
    setMouse({ x, y })
  }

  const floatAnim = (duration, yOffset) =>
    prefersReducedMotion
      ? {}
      : {
          y: [0, -yOffset, 0],
          transition: {
            duration,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[88vh] overflow-hidden border-b border-[#9BEFFF]/10 bg-[#071522] flex items-center"
    >
      {/* Photorealistic Connected-Hands Layer */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `translate3d(${mouse.x * -0.35}px, ${mouse.y * -0.35}px, 0)`,
              }
        }
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/connected-hands.jpg"
          alt="Two realistic human hands reaching toward each other with electric cyan connection"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071522]/75 via-[#071522]/35 to-[#071522]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071522]/85 via-transparent to-[#071522]/85" />
      </motion.div>

      {/* Luminous Cyan Connection Point & Expanding Digital Network */}
      <div className="pointer-events-none absolute inset-0">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {HERO_SKILL_NODES.map((node, idx) => (
            <motion.line
              key={node.label}
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              stroke="rgba(53, 217, 255, 0.28)"
              strokeWidth="0.16"
              strokeDasharray="1 1"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.4 + idx * 0.08, ease: 'easeOut' }}
            />
          ))}
        </svg>

        {/* Central Connection Pulse */}
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : {
                  scale: [1, 1.35, 1],
                  opacity: [0.65, 1, 0.65],
                }
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35D9FF]/20 blur-xl"
        />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35D9FF] shadow-[0_0_24px_#35D9FF]" />

        {/* Floating Skill Nodes */}
        {HERO_SKILL_NODES.map((node, i) => (
          <motion.div
            key={node.label}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: node.delay }}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className="hidden md:flex absolute -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-[#35D9FF]/30 bg-[#071522]/80 px-3 py-1 text-[11px] font-medium text-[#9BEFFF] backdrop-blur-md shadow-[0_0_16px_rgba(53,217,255,0.16)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#35D9FF] animate-pulse" />
            <motion.span animate={floatAnim(4 + (i % 3), 3)}>{node.label}</motion.span>
          </motion.div>
        ))}
      </div>

      {/* Floating 3D Hero Typography */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#35D9FF]/35 bg-[#102A40]/70 px-4 py-1.5 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#9BEFFF] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#35D9FF]" />
          Peer-to-Peer Knowledge Network
        </motion.div>

        <div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transform: `perspective(1000px) translate3d(${mouse.x * 0.45}px, ${mouse.y * 0.45}px, 0)`,
                }
          }
          className="mt-8 space-y-2"
        >
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#F5F8FC] sm:text-6xl lg:text-7xl">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="inline-block"
            >
              <motion.span animate={floatAnim(5.2, 6)} className="inline-block">
                YOUR
              </motion.span>{' '}
              <motion.span
                animate={floatAnim(6.0, 8)}
                className="inline-block text-[#35D9FF] cyan-text-glow"
              >
                SKILLS.
              </motion.span>
            </motion.span>
            <br />
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="inline-block mt-2"
            >
              <motion.span animate={floatAnim(5.6, 5)} className="inline-block">
                SOMEONE
              </motion.span>{' '}
              <motion.span
                animate={floatAnim(6.4, 7)}
                className="inline-block font-editorial italic font-normal text-[#9BEFFF]"
              >
                ELSE&apos;S
              </motion.span>{' '}
              <motion.span animate={floatAnim(5.0, 6)} className="inline-block">
                FUTURE.
              </motion.span>
            </motion.span>
          </h1>
        </div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#8FA6B9] sm:text-lg"
        >
          Teach what you know. Learn what you don&apos;t. Connect through skills.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button to="/marketplace" size="lg">
            EXPLORE SKILLS
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button to="/mentor" variant="secondary" size="lg">
            START TEACHING
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
