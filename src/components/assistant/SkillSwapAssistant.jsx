import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bot, Send, Sparkles, Star, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { answerSkillSwapQuestion } from '../../utils/skillAssistantEngine'

const QUICK_PROMPTS = [
  'Recommend skills for me',
  'Match me with mentors',
  'Generate a roadmap',
  'How do credits & refunds work?',
]

function getStorageKey(memberId) {
  return `skillswap_ai_chat_${memberId}`
}

function loadMemberChat(member) {
  try {
    const raw = localStorage.getItem(getStorageKey(member.id))
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // ignore
  }
  return [
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hi ${member.name}! I'm SkillSwap AI. Ask me for skill recommendations, mentor matches, a learning roadmap, or how credits work.`,
    },
  ]
}

export function SkillSwapAssistant() {
  const { activeMember, members, skills } = useDemo()
  const prefersReducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => loadMemberChat(activeMember))

  useEffect(() => {
    setMessages(loadMemberChat(activeMember))
  }, [activeMember.id])

  useEffect(() => {
    try {
      localStorage.setItem(getStorageKey(activeMember.id), JSON.stringify(messages))
    } catch {
      // ignore
    }
  }, [messages, activeMember.id])

  const sendMessage = (textToSend) => {
    const trimmed = (textToSend ?? input).trim()
    if (!trimmed) return

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed }
    const reply = answerSkillSwapQuestion(trimmed, activeMember, members, skills)
    const aiMsg = { id: `a-${Date.now() + 1}`, sender: 'ai', ...reply }

    setMessages((prev) => [...prev, userMsg, aiMsg])
    if (!textToSend) setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mb-3 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#35D9FF]/35 shadow-[0_16px_48px_rgba(0,0,0,0.55)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#9BEFFF]/15 bg-[#071522]/85 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#35D9FF]/15 text-[#35D9FF]">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-[#F5F8FC]">
                    SkillSwap <span className="text-[#35D9FF]">AI</span>
                  </div>
                  <div className="text-[10px] font-mono-tech text-[#8FA6B9]">
                    Smart Skill Assistant • {activeMember.name}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close SkillSwap AI"
                className="rounded-lg p-1 text-[#8FA6B9] hover:bg-[#102A40] hover:text-[#F5F8FC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#35D9FF] text-[#071522] font-medium'
                        : 'border border-[#9BEFFF]/15 bg-[#102A40]/80 text-[#F5F8FC]'
                    }`}
                  >
                    {msg.text}

                    {msg.recommendations && (
                      <div className="mt-2.5 space-y-2">
                        {msg.recommendations.map(({ skill, reason }) => (
                          <div
                            key={skill.id}
                            className="rounded-xl border border-[#35D9FF]/25 bg-[#071522]/75 p-2.5"
                          >
                            <div className="font-semibold text-[#F5F8FC]">{skill.title}</div>
                            <div className="mt-0.5 text-[11px] text-[#8FA6B9]">
                              Why: {reason} • {skill.credits} CR
                            </div>
                            <Link
                              to={`/skills/${skill.id}`}
                              onClick={() => setOpen(false)}
                              className="mt-1.5 inline-block text-[11px] font-semibold text-[#35D9FF] hover:underline"
                            >
                              View Skill →
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.mentors && (
                      <div className="mt-2.5 space-y-2">
                        {msg.mentors.map(({ mentor, avgRating, matchedSkills }) => (
                          <div
                            key={mentor.id}
                            className="rounded-xl border border-[#35D9FF]/25 bg-[#071522]/75 p-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-[#F5F8FC]">{mentor.name}</span>
                              {avgRating && (
                                <span className="inline-flex items-center gap-1 text-[11px] text-[#9BEFFF]">
                                  <Star className="h-3 w-3 fill-[#35D9FF] text-[#35D9FF]" />
                                  {avgRating}
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#8FA6B9]">
                              Teaches: {matchedSkills.join(', ')}
                            </div>
                            <Link
                              to="/profile"
                              onClick={() => setOpen(false)}
                              className="mt-1.5 inline-block text-[11px] font-semibold text-[#35D9FF] hover:underline"
                            >
                              Open Profile →
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.roadmap && (
                      <div className="mt-2.5 space-y-2">
                        {msg.roadmap.stages.map((st) => (
                          <div
                            key={st.stage}
                            className="rounded-xl border border-[#9BEFFF]/15 bg-[#071522]/75 p-2.5"
                          >
                            <div className="font-mono-tech text-[10px] uppercase text-[#35D9FF]">
                              {st.stage}
                            </div>
                            <div className="font-semibold text-[#F5F8FC]">{st.milestone}</div>
                            <div className="mt-0.5 text-[11px] text-[#8FA6B9]">
                              Practice: {st.practice}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#9BEFFF]/10 px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="shrink-0 rounded-full border border-[#35D9FF]/30 bg-[#102A40]/70 px-2.5 py-1 text-[10px] text-[#9BEFFF] hover:border-[#35D9FF] cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage()
              }}
              className="flex items-center gap-2 border-t border-[#9BEFFF]/15 bg-[#071522]/90 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask SkillSwap AI..."
                className="flex-1 rounded-full border border-[#9BEFFF]/20 bg-[#102A40]/70 px-3.5 py-2 text-xs text-[#F5F8FC] placeholder-[#8FA6B9] focus:border-[#35D9FF] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#35D9FF] text-[#071522] hover:bg-[#9BEFFF] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle SkillSwap AI Assistant"
        className="ml-auto flex items-center gap-2 rounded-full border border-[#35D9FF]/50 bg-[#102A40]/95 px-4 py-3 text-xs font-semibold text-[#F5F8FC] shadow-[0_0_28px_rgba(53,217,255,0.35)] transition-transform hover:scale-105 cursor-pointer"
      >
        <Sparkles className="h-4 w-4 text-[#35D9FF]" />
        <span className="hidden sm:inline">SkillSwap AI</span>
      </button>
    </div>
  )
}
