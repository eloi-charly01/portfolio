'use client'

import { useEffect } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/Button'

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
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="flex flex-col items-center text-center">
        <p className="text-7xl font-bold tracking-tight text-foreground">500</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
          Une erreur s&apos;est produite
        </h1>
        <p className="mt-3 max-w-md text-dim">
          Quelque chose s&apos;est mal passé. Vous pouvez réessayer ou revenir plus tard.
        </p>
        <Button onClick={() => unstable_retry()} className="mt-8">
          <RotateCcw size={16} aria-hidden="true" />
          Réessayer
        </Button>
      </div>
    </main>
  )
}
