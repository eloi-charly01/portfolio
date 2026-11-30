import { ArrowRight } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import Image from 'next/image'
import Link from 'next/link'
import { SectionTitle } from '../ui/SectionTitle'
import { Badge } from '../ui/Badge'
import { PROJECTS } from '@/constants/data'

export function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured)
  const others = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 border-y border-wire bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Projets"
          description="Applications conçues pour résoudre de vrais problèmes métier, avec des résultats mesurables."
        />

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project) => (
            <li key={project.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-wire bg-surface transition-colors hover:border-neutral-300">
                <div className="relative h-44 border-b border-wire bg-panel flex items-center justify-center">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`Capture d'écran — ${project.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span
                      className="text-4xl font-semibold text-ghost tracking-tight select-none"
                      aria-hidden="true"
                    >
                      {project.title.slice(0, 3).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3 text-xs text-dim">
                    <span className="font-medium">{project.company}</span>
                    <span>{project.period}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-foreground">{project.title}</h3>

                  <dl className="mt-4 grid grid-cols-2 gap-2">
                    {project.metrics.slice(0, 2).map(({ metric, label }) => (
                      <div
                        key={metric}
                        className="flex flex-col rounded-lg border border-wire bg-panel p-2.5"
                      >
                        <dt className="order-last mt-1 text-xs text-dim leading-tight">{label}</dt>
                        <dd className="text-lg font-semibold text-foreground leading-none">{metric}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 flex-1 text-sm text-dim leading-relaxed">{project.result}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <li key={tech}>
                        <Badge variant="tech">{tech}</Badge>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-foreground hover:underline underline-offset-4"
                    >
                      Voir le détail<span className="sr-only"> du projet {project.title}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Voir ${project.title} sur GitHub`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-dim hover:text-foreground hover:bg-panel transition-colors"
                      >
                        <GithubIcon size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-dim">Client · Code privé</span>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {others.length > 0 && (
          <ul className="mt-5 grid sm:grid-cols-2 gap-4">
            {others.map((project) => (
              <li
                key={project.id}
                className="flex gap-4 rounded-xl border border-wire bg-surface p-5 transition-colors hover:border-neutral-300"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground">{project.title}</h3>
                    <span className="text-xs text-dim shrink-0">{project.company}</span>
                  </div>
                  <p className="mt-1 text-sm text-dim leading-relaxed">{project.result}</p>
                  <p className="mt-2 text-xs text-dim">
                    {project.technologies.slice(0, 4).join(' · ')}
                  </p>
                </div>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Voir ${project.title} sur GitHub`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-start rounded-lg text-dim hover:text-foreground hover:bg-panel transition-colors"
                  >
                    <GithubIcon size={16} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
