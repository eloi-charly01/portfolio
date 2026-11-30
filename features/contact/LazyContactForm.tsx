'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

function FormPlaceholder() {
  return (
    <div
      className="flex min-h-[470px] items-center justify-center rounded-xl border border-wire bg-surface p-12"
      role="status"
    >
      <Loader2 size={22} className="animate-spin text-dim" aria-hidden="true" />
      <span className="sr-only">Chargement du formulaire</span>
    </div>
  )
}

// Chargé à la demande : évite d'embarquer react-hook-form/zod dans le bundle initial
const ContactForm = dynamic(() => import('./ContactForm').then((m) => m.ContactForm), {
  loading: FormPlaceholder,
})

// Ne monte le formulaire (et ne télécharge son chunk) qu'à l'approche de la section
export function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '600px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref}>{visible ? <ContactForm /> : <FormPlaceholder />}</div>
}
