import { useMemo, useState } from 'react'
import { Calendar, Clock, Coins, Search, SlidersHorizontal, Star } from 'lucide-react'
import { SKILL_CATEGORIES, SKILLS_DATA } from '../data/skillsData'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'

export function MarketplacePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('rating')

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = SKILLS_DATA.filter((skill) => {
      const matchesCategory = category === 'All' || skill.category === category
      const matchesQuery =
        !q ||
        skill.title.toLowerCase().includes(q) ||
        skill.mentorName.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'credits-asc') return a.credits - b.credits
      if (sortBy === 'credits-desc') return b.credits - a.credits
      if (sortBy === 'slots') return b.slots.length - a.slots.length
      return b.rating - a.rating
    })
  }, [query, category, sortBy])

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Skill Marketplace"
        title="Discover 1-on-1 Peer Mentorship"
        subtitle="Filter by discipline, compare credit rates, and reserve an available time slot."
      />

      {/* Search & Sort Bar */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8FA6B9]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, mentors, or topics..."
            className="w-full rounded-full border border-[#9BEFFF]/20 bg-[#102A40]/70 py-2.5 pl-11 pr-4 text-sm text-[#F5F8FC] placeholder-[#8FA6B9] focus:border-[#35D9FF] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-[#35D9FF]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort skills"
            className="rounded-full border border-[#9BEFFF]/20 bg-[#102A40]/80 px-4 py-2 text-xs font-medium text-[#F5F8FC] focus:border-[#35D9FF] focus:outline-none cursor-pointer"
          >
            <option value="rating">Highest Rated</option>
            <option value="credits-asc">Credits: Low to High</option>
            <option value="credits-desc">Credits: High to Low</option>
            <option value="slots">Most Available Slots</option>
          </select>
        </div>
      </div>

      {/* Category Filters */}
      <div className="mt-5 flex flex-wrap gap-2">
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              category === cat
                ? 'bg-[#35D9FF] text-[#071522] shadow-[0_0_18px_rgba(53,217,255,0.3)]'
                : 'border border-[#9BEFFF]/15 bg-[#102A40]/60 text-[#8FA6B9] hover:border-[#35D9FF]/40 hover:text-[#F5F8FC]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="mt-6 text-xs font-mono-tech uppercase tracking-wider text-[#8FA6B9]">
        Showing {filteredSkills.length} of {SKILLS_DATA.length} skill offers
      </div>

      {/* Skill Cards Grid */}
      {filteredSkills.length === 0 ? (
        <Card className="mt-6 text-center py-12">
          <p className="text-sm text-[#8FA6B9]">
            No skills match your search. Try clearing filters.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-4"
            onClick={() => {
              setQuery('')
              setCategory('All')
            }}
          >
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <Card
              key={skill.id}
              hover
              className="flex flex-col justify-between p-0 overflow-hidden"
            >
              <div>
                <div
                  className={`h-24 bg-gradient-to-br ${skill.gradient} p-5 flex items-start justify-between`}
                >
                  <Badge tone="ice">{skill.category}</Badge>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#071522]/75 px-2.5 py-1 text-xs font-semibold text-[#F5F8FC]">
                    <Star className="h-3.5 w-3.5 fill-[#35D9FF] text-[#35D9FF]" />
                    {skill.rating.toFixed(1)}
                    <span className="text-[#8FA6B9] font-normal">({skill.reviewsCount})</span>
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#F5F8FC]">
                    {skill.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#8FA6B9]">
                    {skill.description}
                  </p>

                  {/* Mentor Info */}
                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#35D9FF]/35 bg-[#102A40] font-mono-tech text-xs font-bold text-[#35D9FF]">
                      {skill.mentorInitials}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#F5F8FC]">
                        {skill.mentorName}
                      </div>
                      <div className="text-[11px] text-[#8FA6B9]">{skill.mentorRole}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#9BEFFF]/10 bg-[#071522]/40 px-5 py-4">
                <div className="flex items-center justify-between text-xs text-[#8FA6B9]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#35D9FF]" />
                    {skill.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#35D9FF]" />
                    {skill.slots.length} slots
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#F5F8FC]">
                    <Coins className="h-3.5 w-3.5 text-[#35D9FF]" />
                    {skill.credits} CR
                  </span>
                </div>

                <div className="mt-4 flex gap-2.5">
                  <Button to={`/skills/${skill.id}`} variant="secondary" size="sm" className="flex-1">
                    View Details
                  </Button>
                  <Button to={`/skills/${skill.id}?book=1`} size="sm" className="flex-1">
                    Book Session
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
