import { createContext, useContext, useEffect, useState } from 'react'
import { SKILLS_DATA } from '../data/skillsData'

const STORAGE_KEY = 'skillswap_demo_v1'

const INITIAL_MEMBERS = [
  {
    id: 'm1',
    name: 'Aarav Mehta',
    role: 'Full-Stack & Python Mentor',
    avatar: 'AM',
    credits: 10,
    teachSkills: ['Python', 'System Design'],
    learnSkills: ['UI/UX Design', 'Photography'],
  },
  {
    id: 'm2',
    name: 'Elena Vance',
    role: 'Product Designer',
    avatar: 'EV',
    credits: 10,
    teachSkills: ['UI/UX Design', 'Figma'],
    learnSkills: ['Python', 'Video Editing'],
  },
  {
    id: 'm3',
    name: 'Kian Kapoor',
    role: 'Filmmaker & Sound Designer',
    avatar: 'KK',
    credits: 10,
    teachSkills: ['Video Editing', 'Photography'],
    learnSkills: ['Music', 'Business'],
  },
]

const INITIAL_BOOKINGS = [
  {
    id: 'ses-1',
    skillId: '2',
    skillTitle: 'UI/UX Design Systems & Figma',
    slotId: 's2-1',
    slotLabel: 'Tomorrow • 11:30 AM',
    slotIso: '2026-12-16T11:30:00',
    learnerId: 'm1',
    learnerName: 'Aarav Mehta',
    mentorId: 'm2',
    mentorName: 'Elena Vance',
    durationMins: 45,
    credits: 4,
    status: 'UPCOMING',
    rating: null,
  },
  {
    id: 'ses-2',
    skillId: '1',
    skillTitle: 'Python for Real-World Automation',
    slotId: 's1-2',
    slotLabel: 'Tomorrow • 4:30 PM',
    slotIso: '2026-12-16T16:30:00',
    learnerId: 'm3',
    learnerName: 'Kian Kapoor',
    mentorId: 'm1',
    mentorName: 'Aarav Mehta',
    durationMins: 60,
    credits: 3,
    status: 'COMPLETED',
    rating: 5,
  },
]

const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-seed-1',
    memberId: 'm1',
    type: 'credit',
    title: 'Starting Demo Credits',
    detail: 'Initial allocation',
    amount: 10,
    date: 'Today',
  },
]

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-seed-1',
    title: 'Welcome to SkillSwap',
    message: 'Every demo member starts with 10 credits.',
    time: 'Just now',
    read: false,
  },
]

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.members)) return null
    return parsed
  } catch {
    return null
  }
}

const DemoContext = createContext(null)

export function DemoProvider({ children }) {
  const saved = loadInitialState()

  const [members, setMembers] = useState(saved?.members || INITIAL_MEMBERS)
  const [activeMemberId, setActiveMemberId] = useState(
    saved?.activeMemberId || INITIAL_MEMBERS[0].id
  )
  const [skills, setSkills] = useState(saved?.skills || SKILLS_DATA)
  const [bookings, setBookings] = useState(saved?.bookings || INITIAL_BOOKINGS)
  const [transactions, setTransactions] = useState(
    saved?.transactions || INITIAL_TRANSACTIONS
  )
  const [notifications, setNotifications] = useState(
    saved?.notifications || INITIAL_NOTIFICATIONS
  )

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          members,
          activeMemberId,
          skills,
          bookings,
          transactions,
          notifications,
        })
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [members, activeMemberId, skills, bookings, transactions, notifications])

  const activeMember = members.find((m) => m.id === activeMemberId) || members[0]

  const pushNotification = (title, message) => {
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, title, message, time: 'Just now', read: false },
      ...prev,
    ])
  }

  const recordTransaction = (memberId, type, title, detail, amount) => {
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        memberId,
        type,
        title,
        detail,
        amount,
        date: 'Just now',
      },
      ...prev,
    ])
  }

  const bookSession = (skill, slot) => {
    if (!slot) return { ok: false, error: 'Please select an available time slot.' }
    if (skill.mentorId === activeMember.id) {
      return { ok: false, error: 'You cannot book your own skill offer.' }
    }
    const activeLearnerBookings = bookings.filter(
      (b) =>
        b.learnerId === activeMember.id &&
        ['BOOKED', 'CONFIRMED', 'UPCOMING'].includes(b.status)
    )
    if (activeLearnerBookings.length >= 3) {
      return { ok: false, error: 'Maximum 3 active bookings allowed per learner.' }
    }
    const slotTaken = bookings.some(
      (b) =>
        b.skillId === skill.id &&
        b.slotId === slot.id &&
        b.status !== 'CANCELLED'
    )
    if (slotTaken) {
      return { ok: false, error: 'This time slot is already booked by another learner.' }
    }
    if (activeMember.credits < skill.credits) {
      return {
        ok: false,
        error: `Insufficient credits (${activeMember.credits} CR available, ${skill.credits} CR required).`,
      }
    }

    setMembers((prev) =>
      prev.map((m) =>
        m.id === activeMember.id ? { ...m, credits: m.credits - skill.credits } : m
      )
    )
    const newBooking = {
      id: `ses-${Date.now()}`,
      skillId: skill.id,
      skillTitle: skill.title,
      slotId: slot.id,
      slotLabel: slot.label,
      slotIso: slot.iso,
      learnerId: activeMember.id,
      learnerName: activeMember.name,
      mentorId: skill.mentorId,
      mentorName: skill.mentorName,
      durationMins: parseInt(skill.duration, 10) || 60,
      credits: skill.credits,
      status: 'BOOKED',
      rating: null,
    }
    setBookings((prev) => [newBooking, ...prev])
    recordTransaction(
      activeMember.id,
      'debit',
      `Booked: ${skill.title}`,
      `Mentor: ${skill.mentorName}`,
      -skill.credits
    )
    pushNotification('Booking Confirmed', `${skill.title} (${slot.label})`)
    return { ok: true, booking: newBooking }
  }

  const cancelBooking = (bookingId) => {
    const target = bookings.find((b) => b.id === bookingId)
    if (!target || target.status === 'CANCELLED' || target.status === 'COMPLETED') return

    const hoursUntil = (new Date(target.slotIso).getTime() - Date.now()) / (1000 * 60 * 60)
    const refundAmount =
      hoursUntil >= 2 ? target.credits : Math.floor(target.credits * 0.5)

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'CANCELLED' } : b))
    )
    if (refundAmount > 0) {
      setMembers((prev) =>
        prev.map((m) =>
          m.id === target.learnerId ? { ...m, credits: m.credits + refundAmount } : m
        )
      )
      recordTransaction(
        target.learnerId,
        'refund',
        `Refund: ${target.skillTitle}`,
        hoursUntil >= 2 ? '100% refund (2+ hrs notice)' : '50% refund (<2 hrs notice)',
        refundAmount
      )
    }
    pushNotification(
      'Session Cancelled',
      `${target.skillTitle} cancelled. Refunded ${refundAmount} CR.`
    )
  }

  const advanceBookingStatus = (bookingId, nextStatus) => {
    const target = bookings.find((b) => b.id === bookingId)
    if (!target || target.status === 'CANCELLED') return

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: nextStatus } : b))
    )

    if (nextStatus === 'COMPLETED' && target.status !== 'COMPLETED') {
      setMembers((prev) =>
        prev.map((m) =>
          m.id === target.mentorId ? { ...m, credits: m.credits + target.credits } : m
        )
      )
      recordTransaction(
        target.mentorId,
        'credit',
        `Completed Teaching: ${target.skillTitle}`,
        `Learner: ${target.learnerName}`,
        target.credits
      )
      pushNotification(
        'Session Completed',
        `${target.mentorName} earned ${target.credits} CR for ${target.skillTitle}.`
      )
    }
  }

  const rateBooking = (bookingId, stars) => {
    const target = bookings.find((b) => b.id === bookingId)
    if (!target || target.status !== 'COMPLETED' || target.rating !== null) return
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, rating: stars } : b))
    )
    pushNotification('Rating Submitted', `Rated ${target.skillTitle} ${stars}/5 stars.`)
  }

  const addSkillOffer = (title, credits) => {
    const newSkill = {
      id: `${Date.now()}`,
      title,
      category: 'Engineering',
      mentorId: activeMember.id,
      mentorName: activeMember.name,
      mentorRole: activeMember.role,
      mentorInitials: activeMember.avatar,
      rating: 5.0,
      reviewsCount: 1,
      duration: '60 min',
      credits: Number(credits),
      description: 'Peer-led 1-on-1 mentorship session.',
      outcomes: ['Hands-on guided practice', 'Q&A and feedback'],
      slots: [
        { id: `sl-${Date.now()}-1`, label: 'Tomorrow • 5:00 PM', iso: '2026-12-16T17:00:00' },
      ],
      gradient: 'from-[#35D9FF]/25 via-[#102A40] to-[#071522]',
    }
    setSkills((prev) => [newSkill, ...prev])
    pushNotification('Skill Offer Published', `${title} (${credits} CR)`)
  }

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setMembers(INITIAL_MEMBERS)
    setActiveMemberId(INITIAL_MEMBERS[0].id)
    setSkills(SKILLS_DATA)
    setBookings(INITIAL_BOOKINGS)
    setTransactions(INITIAL_TRANSACTIONS)
    setNotifications(INITIAL_NOTIFICATIONS)
  }

  return (
    <DemoContext.Provider
      value={{
        members,
        activeMember,
        activeMemberId,
        setActiveMemberId,
        skills,
        bookings,
        transactions,
        notifications,
        bookSession,
        cancelBooking,
        advanceBookingStatus,
        rateBooking,
        addSkillOffer,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used within a DemoProvider')
  return ctx
}
