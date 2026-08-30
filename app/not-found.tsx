import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page introuvable',
}

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p
          className="text-8xl sm:text-9xl font-extrabold text-primary tracking-tighter leading-none"
          style={{ textShadow: '0 0 30px rgba(255,45,85,0.5)' }}
        >
          404
        </p>
        <h1 className="mt-6 text-xl sm:text-2xl font-extrabold text-foreground uppercase tracking-tight">
          Page introuvable
        </h1>
        <p className="mt-3 text-dim text-sm max-w-md">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-widest uppercase bg-primary text-white border border-primary hover:bg-primary/90 transition-colors clip-cyber"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  )
}
