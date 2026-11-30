import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Building2, Calendar, Lock } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import type { Metadata } from 'next'
import { PROJECTS } from '@/constants/data'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: `${project.title} — Eloi Charly`,
    description: project.solution,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  const sections = [
    { title: 'Problématique', content: project.problem },
    { title: 'Solution développée', content: project.solution },
    { title: 'Résultats obtenus', content: project.result },
  ]

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <div className="border-b border-wire pt-28 pb-16">
          <div className="max-w-4xl mx-auto px-6">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 py-1 text-sm font-medium text-dim hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Retour aux projets
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-dim">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <Building2 size={14} aria-hidden="true" />
                {project.company}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                {project.period}
              </span>
            </div>

            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
              {project.title}
            </h1>

            <dl className="mt-8 flex flex-wrap gap-3">
              {project.metrics.map(({ metric, label }) => (
                <div
                  key={metric}
                  className="flex min-w-32 flex-col rounded-xl border border-wire bg-surface px-5 py-4"
                >
                  <dt className="order-last mt-1 text-sm text-dim leading-snug">{label}</dt>
                  <dd className="text-3xl font-semibold text-foreground leading-none">{metric}</dd>
                </div>
              ))}
            </dl>

            {project.image && (
              <div className="relative mt-10 aspect-video overflow-hidden rounded-xl border border-wire bg-panel">
                <Image
                  src={project.image}
                  alt={`Capture d'écran — ${project.title}`}
                  fill
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
          {sections.map(({ title, content }) => (
            <section key={title} className="border-b border-wire pb-12">
              <h2 className="text-xl font-semibold tracking-tight text-foreground mb-3">{title}</h2>
              <p className="text-dim text-lg leading-relaxed">{content}</p>
            </section>
          ))}

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              Technologies utilisées
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Badge variant="tech">{tech}</Badge>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            {project.githubUrl ? (
              <Button href={project.githubUrl} variant="outline">
                <GithubIcon size={16} aria-hidden="true" />
                Voir sur GitHub
              </Button>
            ) : (
              <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-wire px-4 text-sm text-dim">
                <Lock size={14} aria-hidden="true" />
                Projet client — code privé
              </span>
            )}
            <Button href="/#contact">Discutons de votre projet</Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
