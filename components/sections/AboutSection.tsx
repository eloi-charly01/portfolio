import { MapPin, Globe, Award } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { Card } from '../ui/Card'

const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Architecture & Performance',
    description:
      "Conception de systèmes scalables avec API Platform, DDD et patterns modernes. Optimisation SQL avancée pour des performances maximales.",
  },
  {
    number: '02',
    title: 'Impact mesurable',
    description:
      "Réductions de 40 à 70% des temps de traitement sur chaque mission. Des résultats concrets, chiffrés et vérifiables.",
  },
  {
    number: '03',
    title: 'Excellence technique',
    description:
      "Clean Architecture, principes SOLID, tests automatisés. Code maintenable et évolutif comme standard, pas comme option.",
  },
  {
    number: '04',
    title: 'Expertise Full Stack',
    description:
      "De la modélisation BDD aux interfaces React/Next.js. Vision complète de la stack pour des solutions cohérentes.",
  },
]

const INFO_CARDS = [
  { icon: MapPin, label: 'Localisation', value: 'Antananarivo, Madagascar' },
  { icon: Globe, label: 'Langues', value: 'Français · Anglais · Malgache' },
  { icon: Award, label: 'Formation', value: 'Master 2 · CNTEMAD 2024' },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="À propos"
          description="Architecte de solutions web robustes, passionné par le clean code et les architectures scalables."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="space-y-4 text-dim leading-relaxed">
              <p>
                Développeur Full Stack depuis{' '}
                <strong className="text-foreground font-semibold">plus de 4 ans</strong>, spécialisé
                dans la conception d’applications métier critiques avec{' '}
                <strong className="text-foreground font-semibold">Symfony</strong>,{' '}
                <strong className="text-foreground font-semibold">Laravel</strong> et{' '}
                <strong className="text-foreground font-semibold">API Platform</strong>.
              </p>
              <p>
                Mon expertise couvre l’ensemble de la chaîne de valeur : de l’architecture backend
                et la modélisation de bases de données complexes, jusqu’aux interfaces modernes avec{' '}
                <strong className="text-foreground font-semibold">React / Next.js</strong>. Chaque
                ligne de code est pensée pour la maintenabilité et la performance.
              </p>
              <p>
                Adepte des principes{' '}
                <strong className="text-foreground font-semibold">SOLID</strong> et du{' '}
                <strong className="text-foreground font-semibold">Clean Code</strong>, je privilégie
                les architectures robustes et évolutives. Résultats mesurables : réductions de 40 à
                70% des temps de traitement sur mes projets récents.
              </p>
            </div>

            <dl className="grid sm:grid-cols-2 gap-3">
              {INFO_CARDS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-wire bg-surface p-4">
                  <dt className="flex items-center gap-2 text-xs text-dim">
                    <Icon size={14} className="shrink-0" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-sm font-medium text-dim mb-4">Ce que j’apporte</h3>
            <ul className="space-y-3">
              {HIGHLIGHTS.map(({ number, title, description }) => (
                <Card key={number} as="li" size="sm" className="flex gap-4 p-5">
                  <span className="text-sm font-mono text-ghost shrink-0 mt-0.5" aria-hidden="true">
                    {number}
                  </span>
                  <div>
                    <h4 className="font-semibold text-foreground">{title}</h4>
                    <p className="mt-1 text-sm text-dim leading-relaxed">{description}</p>
                  </div>
                </Card>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
