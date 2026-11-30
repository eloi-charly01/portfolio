import { GraduationCap, BookOpen, Code2, Server } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { Card } from '../ui/Card'
import { EDUCATION } from '@/constants/data'

const SELF_LEARNING = [
  {
    icon: Code2,
    label: 'DDD & CQRS',
    desc: 'Domain-Driven Design et Command Query Responsibility Segregation en auto-formation continue',
  },
  {
    icon: Server,
    label: 'Docker & CI/CD',
    desc: "Containerisation, GitHub Actions, pipelines de déploiement automatisés",
  },
  {
    icon: BookOpen,
    label: 'PHP 8+ & Symfony',
    desc: 'Fiber, Enums, Readonly properties, attributs PHP 8.2+, nouvelles APIs Symfony',
  },
  {
    icon: Code2,
    label: 'NestJS & TypeScript',
    desc: 'Backend Node.js typé, microservices, décorateurs et architecture modulaire',
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-24 border-y border-wire bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Formation"
          description="Formation académique solide et veille technologique continue."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-medium text-dim mb-4">
              <GraduationCap size={16} aria-hidden="true" />
              Formation académique
            </h3>
            <Card size="lg" hover={false}>
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-wire bg-panel">
                  <GraduationCap size={20} className="text-foreground" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground leading-tight">
                    {EDUCATION.degree} — {EDUCATION.field}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-foreground">{EDUCATION.institution}</p>
                  <p className="mt-0.5 text-sm text-dim">
                    {EDUCATION.location} · {EDUCATION.year}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {EDUCATION.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-dim">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ghost" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-medium text-dim mb-4">
              <BookOpen size={16} aria-hidden="true" />
              Veille & Auto-formation
            </h3>
            <ul className="space-y-3">
              {SELF_LEARNING.map(({ icon: Icon, label, desc }) => (
                <li key={label} className="flex gap-3 rounded-xl border border-wire bg-surface p-4">
                  <Icon size={16} className="text-dim shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h4 className="font-medium text-foreground">{label}</h4>
                    <p className="mt-0.5 text-sm text-dim leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 rounded-xl border border-wire bg-panel p-4 text-sm text-dim leading-relaxed">
              <span className="font-medium text-foreground">github.com/eloi-charly01</span> — Projets
              web personnels avec React, Next.js, NestJS et API Platform pour explorer les
              architectures modernes et l’approche API-first.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
