const ROADMAP_TEMPLATES = {
  python: {
    beginner: {
      milestone: 'Syntax, data structures & file I/O',
      practice: 'Write a script that cleans and summarizes a CSV file.',
    },
    intermediate: {
      milestone: 'APIs, virtual environments & modular CLI tools',
      practice: 'Build a CLI tool that fetches JSON from a public API.',
    },
    advanced: {
      milestone: 'Automation pipelines, testing & error resilience',
      practice: 'Schedule an automated workflow with unit tests.',
    },
  },
  design: {
    beginner: {
      milestone: 'Visual hierarchy, spacing & typography',
      practice: 'Redesign a landing card using an 8px spacing grid.',
    },
    intermediate: {
      milestone: 'Design tokens & reusable Figma components',
      practice: 'Build a dark-mode button & card system with variants.',
    },
    advanced: {
      milestone: 'Prototyping, accessibility & developer handoff',
      practice: 'Create an interactive prototype with contrast checks.',
    },
  },
  default: {
    beginner: {
      milestone: 'Core fundamentals & vocabulary',
      practice: 'Complete a 30-minute guided foundational exercise.',
    },
    intermediate: {
      milestone: 'Structured projects & peer feedback',
      practice: 'Book a 1-on-1 SkillSwap session to review your work.',
    },
    advanced: {
      milestone: 'Real-world mastery & teaching others',
      practice: 'Publish your own beginner skill offer in Mentor Desk.',
    },
  },
}

export function recommendSkills(query, activeMember, skills) {
  const tokens = (query || '')
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 2)
  const interests = (activeMember?.learnSkills || []).map((s) => s.toLowerCase())

  const scored = skills.map((skill) => {
    const hay = `${skill.title} ${skill.category} ${skill.description}`.toLowerCase()
    let score = 0
    const reasons = []

    tokens.forEach((t) => {
      if (hay.includes(t)) {
        score += 3
        reasons.push(`matches "${t}"`)
      }
    })

    interests.forEach((interest) => {
      if (hay.includes(interest)) {
        score += 2
        reasons.push(`aligns with your interest in ${interest}`)
      }
    })

    return { skill, score, reason: reasons[0] || `popular in ${skill.category}` }
  })

  return scored
    .sort((a, b) => b.score - a.score || b.skill.rating - a.skill.rating)
    .slice(0, 3)
}

export function matchMentors(query, activeMember, members, skills) {
  const q = (query || '').toLowerCase()
  const interests = (activeMember?.learnSkills || []).map((s) => s.toLowerCase())

  return members
    .filter((m) => m.id !== activeMember?.id)
    .map((mentor) => {
      const mentorSkills = skills.filter((s) => s.mentorId === mentor.id)
      const avgRating =
        mentorSkills.length > 0
          ? (
              mentorSkills.reduce((sum, s) => sum + s.rating, 0) / mentorSkills.length
            ).toFixed(1)
          : null

      const matched = mentor.teachSkills.filter(
        (t) =>
          interests.some((i) => t.toLowerCase().includes(i)) ||
          (q && t.toLowerCase().includes(q))
      )

      return {
        mentor,
        avgRating,
        matchedSkills: matched.length > 0 ? matched : mentor.teachSkills,
      }
    })
    .slice(0, 3)
}

export function generateRoadmap(skillTitle) {
  const lower = (skillTitle || '').toLowerCase()
  const tpl = lower.includes('python')
    ? ROADMAP_TEMPLATES.python
    : lower.includes('design') || lower.includes('figma') || lower.includes('ui')
      ? ROADMAP_TEMPLATES.design
      : ROADMAP_TEMPLATES.default

  return {
    skillTitle: skillTitle || 'Your Selected Skill',
    stages: [
      { stage: 'Beginner', ...tpl.beginner },
      { stage: 'Intermediate', ...tpl.intermediate },
      { stage: 'Advanced', ...tpl.advanced },
    ],
  }
}

const GREETING_RESPONSES = [
  'Hey! Welcome to SkillSwap. What would you like to learn or teach today?',
  'Hello! Great to see you on SkillSwap. Looking to book a session or explore new skills?',
  'Hi there! Ready to discover skills, match with mentors, or build a learning roadmap?',
]

const GRATITUDE_RESPONSES = [
  "You're welcome! I'm always here to help you explore skills and discover new learning opportunities on SkillSwap.",
  'Anytime! Let me know if you want skill recommendations, mentor matches, or a roadmap.',
  'Happy to help! Keep exploring and exchanging skills on SkillSwap.',
]

const FAREWELL_RESPONSES = [
  'Goodbye! Keep learning, keep sharing, and keep growing with SkillSwap.',
  'See you soon! Your next SkillSwap session is always a click away.',
  'Take care! Come back anytime you want to explore new skills.',
]

const POLITE_RESPONSES = [
  "I'm doing great and ready to help you find your next learning opportunity!",
  "Doing well, thanks for asking! What skill are you excited to explore today?",
]

function normalizeInput(raw) {
  return (raw || '')
    .toLowerCase()
    .replace(/[^\w\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function pickResponse(list, seedText) {
  const idx = seedText.length % list.length
  return list[idx]
}

export function answerSkillSwapQuestion(input, activeMember, members, skills) {
  const normalized = normalizeInput(input)

  if (!normalized) {
    return {
      text: 'Ask me for skill recommendations, mentor matches, a learning roadmap, or how SkillSwap credits and sessions work.',
    }
  }

  // Gratitude
  if (
    /^(thanks|thank you|thanks a lot|thank u|thx|ty|much appreciated|i appreciate it)(\s|$)/.test(
      normalized
    ) ||
    /\b(thank you so much|thanks a lot|i appreciate it)\b/.test(normalized)
  ) {
    return { text: pickResponse(GRATITUDE_RESPONSES, normalized) }
  }

  // Farewells
  if (/^(bye|goodbye|see you|see ya|cya|take care)(\s|$)/.test(normalized)) {
    return { text: pickResponse(FAREWELL_RESPONSES, normalized) }
  }

  // Polite questions
  if (
    /\b(how are you|how r u|whats up|what's up|hows it going|how's it going)\b/.test(
      normalized
    ) ||
    normalized === 'sup'
  ) {
    return { text: pickResponse(POLITE_RESPONSES, normalized) }
  }

  // Introduction
  if (/\b(who are you|what are you|what can you do)\b/.test(normalized)) {
    return {
      text: `I'm SkillSwap AI, your built-in Smart Skill Assistant. I can recommend marketplace skills, match you with peer mentors, generate 3-stage learning roadmaps, and explain SkillSwap credits and sessions.`,
    }
  }

  // Help
  if (
    normalized === 'help' ||
    /\b(help me|what features do you offer|how do i use this)\b/.test(normalized)
  ) {
    return {
      text: 'I can help you: (1) Recommend skills from the marketplace, (2) Match you with peer mentors, (3) Generate Beginner-to-Advanced learning roadmaps, and (4) Answer questions about credits, bookings, and refunds.',
    }
  }

  // Greetings
  if (
    /^(hi|hello|hey|hiya|good morning|good afternoon|good evening)(\s|$)/.test(
      normalized
    )
  ) {
    return { text: pickResponse(GREETING_RESPONSES, normalized) }
  }

  const text = normalized

  if (text.includes('credit') || text.includes('wallet')) {
    return {
      text: 'Every demo member starts with 10 credits. Learners spend 1–5 credits when booking a session, and mentors receive those credits only after the session is marked completed.',
    }
  }

  if (text.includes('cancel') || text.includes('refund')) {
    return {
      text: 'Cancelling at least 2 hours before the session start gives a 100% credit refund. Cancelling less than 2 hours before start gives a 50% refund, rounded down.',
    }
  }

  if (text.includes('book') || text.includes('session')) {
    return {
      text: 'You can book any available time slot on a Skill Details page. Each learner can have up to 3 active bookings at once, and each slot holds 1 learner.',
    }
  }

  if (text.includes('roadmap') || text.includes('plan')) {
    const targetSkill =
      skills.find((s) => text.includes(s.title.toLowerCase().split(' ')[0]))?.title ||
      activeMember.learnSkills[0] ||
      'Python Automation'
    return {
      text: `Here is a 3-stage learning roadmap for ${targetSkill}:`,
      roadmap: generateRoadmap(targetSkill),
    }
  }

  if (text.includes('mentor') || text.includes('match')) {
    const matches = matchMentors(text, activeMember, members, skills)
    return {
      text: 'Here are the best mentor matches from the SkillSwap community:',
      mentors: matches,
    }
  }

  if (
    text.includes('recommend') ||
    text.includes('skill') ||
    text.includes('learn') ||
    text.includes('python') ||
    text.includes('design') ||
    text.includes('photo') ||
    text.includes('video')
  ) {
    const recs = recommendSkills(text, activeMember, skills)
    return {
      text: 'Based on your profile and query, here are matching skills from the marketplace:',
      recommendations: recs,
    }
  }

  return {
    text: "I'm not sure how to answer that yet, but I can help you discover skills, find mentors and create learning roadmaps.",
  }
}
