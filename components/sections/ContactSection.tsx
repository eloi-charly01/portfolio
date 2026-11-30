import { Mail, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'
import { SectionTitle } from '../ui/SectionTitle'
import { LazyContactForm } from '@/features/contact/LazyContactForm'
import { PERSONAL_INFO } from '@/constants/data'

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/eloi-charly01',
    href: PERSONAL_INFO.github,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/eloi-charly',
    href: PERSONAL_INFO.linkedin,
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: 'Antananarivo, Madagascar',
    href: undefined,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          centered
          label="Contact"
          description="Parlons de votre projet. Échangeons sur vos besoins techniques et vos défis d'architecture."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-foreground">Discutons de votre projet</h3>
              <p className="text-dim leading-relaxed">
                Que ce soit pour une mission de développement, un audit technique ou du conseil
                en architecture, je suis à l’écoute de vos besoins. Réponse garantie sous 24h.
              </p>
            </div>

            <dl className="space-y-3">
              {CONTACT_LINKS.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <Icon size={16} className="text-dim shrink-0" aria-hidden="true" />
                  <dt className="w-24 shrink-0 text-sm text-dim">{label}</dt>
                  <dd className="min-w-0">
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block truncate py-1 text-sm font-medium text-foreground hover:underline underline-offset-4"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-foreground">{value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <blockquote className="border-l-2 border-wire pl-4 text-sm text-dim leading-relaxed italic">
              « Je préfère construire des systèmes robustes et maintenables plutôt que du code
              rapide qui crée de la dette technique. Chaque ligne de code que j’écris, je l’écris
              comme si quelqu’un d’autre devait le maintenir demain. »
            </blockquote>
          </div>

          <div>
            <LazyContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
