'use client'

import { useEffect } from 'react'
import { RotateCcw } from 'lucide-react'

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p
          className="text-8xl sm:text-9xl font-extrabold text-primary tracking-tighter leading-none"
          style={{ textShadow: '0 0 30px rgba(255,45,85,0.5)' }}
        >
          500
        </p>
        <h1 className="mt-6 text-xl sm:text-2xl font-extrabold text-foreground uppercase tracking-tight">
          Une erreur s&apos;est produite
        </h1>
        <p className="mt-3 text-dim text-sm max-w-md">
          Quelque chose s&apos;est mal passé. Vous pouvez réessayer ou revenir plus tard.
        </p>
        <button
          onClick={() => unstable_retry()}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-widest uppercase bg-primary text-white border border-primary hover:bg-primary/90 transition-colors clip-cyber"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Réessayer
        </button>
      </div>
    </main>
  )
}
