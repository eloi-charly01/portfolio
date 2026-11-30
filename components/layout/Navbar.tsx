'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'

const NAV_LINKS = [
  { href: '#about', label: 'À propos' },
  { href: '#skills', label: 'Compétences' },
  { href: '#experience', label: 'Expériences' },
  { href: '#projects', label: 'Projets' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.1, rootMargin: '-10% 0px -50% 0px' }
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200',
          scrolled || menuOpen
            ? 'bg-background/90 backdrop-blur border-wire'
            : 'bg-background border-transparent'
        )}
      >
        <nav
          aria-label="Navigation principale"
          className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between"
        >
          <a href="#home" className="font-semibold text-foreground tracking-tight shrink-0">
            Eloi Charly
          </a>

          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ href, label }) => {
              const active = activeSection === href.slice(1)
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={active ? 'location' : undefined}
                    className={clsx(
                      'text-sm transition-colors',
                      active ? 'text-foreground font-medium' : 'text-dim hover:text-foreground'
                    )}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-flex h-9 items-center rounded-lg bg-foreground px-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
          >
            Me contacter
          </a>

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-panel"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-16 z-40 bg-background px-6 py-8 md:hidden animate-fade-in"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-3 text-lg font-medium text-foreground hover:bg-panel"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
