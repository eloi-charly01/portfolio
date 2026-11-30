import { Download, Mail, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'
import { Button } from '../ui/Button'
import { PERSONAL_INFO } from '@/constants/data'

const SOCIAL_LINKS = [
  { href: PERSONAL_INFO.github, icon: GithubIcon, label: 'GitHub' },
  { href: PERSONAL_INFO.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
  { href: `mailto:${PERSONAL_INFO.email}`, icon: Mail, label: 'Email' },
]

const STATS = [
  { value: `${PERSONAL_INFO.yearsOfExperience}+`, label: "ans d'expérience" },
  { value: `${PERSONAL_INFO.projectsCompleted}+`, label: 'projets majeurs' },
  { value: `${PERSONAL_INFO.technologiesMastered}+`, label: 'technologies' },
]

export function HeroSection() {
  return (
    <section id="home" className="border-b border-wire">
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <p className="inline-flex items-center gap-2 text-sm text-dim">
          <MapPin size={15} aria-hidden="true" />
          Antananarivo, Madagascar · Disponible en télétravail
        </p>

        <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
          Eloi Charly
        </h1>
        <p className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-dim">
          Développeur Full Stack
        </p>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">
          Je conçois des applications métier robustes avec PHP, Symfony, Laravel et API Platform,
          et des interfaces modernes avec React et Next.js.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Button href="#projects" size="lg">
            Voir mes projets
          </Button>
          <Button href="#contact" variant="outline" size="lg">
            Me contacter
          </Button>
          <Button href="/cv/eloi-charly-cv.pdf" variant="ghost" size="lg" download>
            <Download size={16} aria-hidden="true" />
            Télécharger le CV
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-dim hover:text-foreground transition-colors"
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <dl className="mt-14 grid grid-cols-3 gap-6 max-w-xl border-t border-wire pt-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col">
              <dt className="order-last mt-1 text-sm text-dim">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
