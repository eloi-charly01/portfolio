import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'

const SOCIAL_LINKS = [
  { href: 'https://github.com/eloi-charly01', label: 'Voir mon profil GitHub', icon: GithubIcon },
  { href: 'https://linkedin.com/in/eloi-charly', label: 'Voir mon profil LinkedIn', icon: LinkedinIcon },
  { href: 'mailto:nandry556@gmail.com', label: "M'envoyer un email", icon: Mail },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-wire bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-semibold text-foreground tracking-tight">Eloi Charly</p>

        <nav aria-label="Réseaux sociaux">
          <ul className="flex items-center gap-1">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-dim hover:text-foreground hover:bg-panel transition-colors"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-dim">© {year} Eloi Charly — Développeur Full Stack</p>
      </div>
    </footer>
  )
}
