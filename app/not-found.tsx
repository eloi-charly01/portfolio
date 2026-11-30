import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Page introuvable',
}

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="flex flex-col items-center text-center">
        <p className="text-7xl font-bold tracking-tight text-foreground">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
          Page introuvable
        </h1>
        <p className="mt-3 max-w-md text-dim">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Button href="/" className="mt-8">
          <ArrowLeft size={16} aria-hidden="true" />
          Retour à l&apos;accueil
        </Button>
      </div>
    </main>
  )
}
