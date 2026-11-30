import { Zap, Layers, Database, ShieldCheck, Brain, type LucideIcon } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { Button } from '../ui/Button'
import { SERVICES } from '@/constants/data'

const ICON_MAP: Record<string, LucideIcon> = {
  Zap,
  Layers,
  Database,
  ShieldCheck,
  Brain,
}

export function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          centered
          label="Services"
          description="Ce que je peux faire pour vous, en freelance ou en mission longue durée."
        />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon]
            return (
              <li
                key={service.id}
                className="rounded-xl border border-wire bg-surface p-6 transition-colors hover:border-neutral-300"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-wire bg-panel">
                  {Icon && <Icon size={18} className="text-foreground" aria-hidden="true" />}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm text-dim leading-relaxed">{service.description}</p>

                <ul className="mt-4 space-y-2">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-dim">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-ghost" aria-hidden="true" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>

        <div className="mt-14 text-center">
          <p className="text-dim mb-6 text-lg">Vous avez un projet ? Discutons de vos besoins.</p>
          <Button href="#contact" size="lg">
            Démarrons votre projet
          </Button>
        </div>
      </div>
    </section>
  )
}
