import { Calendar, MapPin } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { Badge } from '../ui/Badge'
import { EXPERIENCES } from '@/constants/data'

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Expériences"
          description="5 missions professionnelles, des résultats mesurables à chaque étape."
        />

        <ol className="relative border-l border-wire ml-1.5 space-y-10">
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="relative pl-8">
              <span
                className="absolute -left-1.5 top-6 h-3 w-3 rounded-full bg-foreground ring-4 ring-background"
                aria-hidden="true"
              />

              <article className="rounded-xl border border-wire bg-surface p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground leading-snug">{exp.title}</h3>
                    <p className="mt-1 text-sm text-dim">
                      <span className="font-medium text-foreground">{exp.company}</span>
                      <span aria-hidden="true"> · </span>
                      {exp.contract}
                    </p>
                  </div>
                  {exp.current && (
                    <span className="rounded-md border border-wire bg-panel px-2 py-0.5 text-xs font-medium text-foreground">
                      Poste actuel
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-dim">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} aria-hidden="true" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>

                <p className="mt-4 text-sm text-dim leading-relaxed">{exp.summary}</p>

                <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {exp.achievements.map(({ metric, label }) => (
                    <div
                      key={metric}
                      className="flex flex-col rounded-lg border border-wire bg-panel p-3"
                    >
                      <dt className="order-last mt-1 text-xs text-dim leading-tight">{label}</dt>
                      <dd className="text-xl font-semibold text-foreground leading-none">{metric}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {exp.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge variant="tech">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
