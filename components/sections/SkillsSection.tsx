'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { SectionTitle } from '../ui/SectionTitle'
import { ProgressBar } from '../ui/ProgressBar'
import { SKILL_CATEGORIES } from '@/constants/data'

export function SkillsSection() {
  const [activeId, setActiveId] = useState('backend')

  const activeCategory = SKILL_CATEGORIES.find((c) => c.id === activeId)!

  return (
    <section id="skills" className="py-24 border-y border-wire bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Compétences"
          description="Technologies et pratiques au cœur de mon expertise quotidienne."
        />

        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Catégories de compétences">
          {SKILL_CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveId(id)}
              aria-pressed={activeId === id}
              className={clsx(
                'h-9 rounded-lg px-3 text-sm font-medium transition-colors',
                activeId === id
                  ? 'bg-foreground text-white'
                  : 'border border-wire bg-surface text-dim hover:text-foreground hover:border-neutral-400'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div key={activeId} className="grid sm:grid-cols-2 gap-x-12 gap-y-6 animate-fade-in">
          {activeCategory.skills.map(({ name, level }) => (
            <ProgressBar key={name} label={name} value={level} showLevel />
          ))}
        </div>
      </div>
    </section>
  )
}
