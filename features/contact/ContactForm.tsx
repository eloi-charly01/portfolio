'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Le nom doit faire au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  subject: z.string().min(3, 'Le sujet est requis'),
  message: z.string().min(20, 'Le message doit faire au moins 20 caractères'),
  // Honeypot anti-spam — doit rester vide
  website: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const inputBase =
  'w-full rounded-lg border bg-surface px-3.5 py-2.5 text-base sm:text-sm text-foreground placeholder:text-ghost transition-colors focus:outline-none focus:ring-2'

const inputState = (hasError: boolean) =>
  hasError
    ? 'border-red-700 focus:ring-red-200'
    : 'border-wire hover:border-neutral-400 focus:border-foreground focus:ring-neutral-200'

const labelClass = 'block text-sm font-medium text-foreground mb-1.5'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {message}
    </p>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-xl border border-wire bg-surface p-12 text-center"
      >
        <CheckCircle size={40} className="text-foreground mb-4" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-foreground">Message envoyé !</h3>
        <p className="mt-2 text-sm text-dim">Je vous répondrai dans les 24 heures.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 py-1 text-sm font-medium text-foreground underline underline-offset-4 hover:text-dim"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative space-y-4 rounded-xl border border-wire bg-surface p-6"
      noValidate
    >
      {/* Honeypot — invisible pour les humains, rempli par les bots */}
      <input
        {...register('website')}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Nom <span aria-hidden="true">*</span>
          </label>
          <input
            {...register('name')}
            id="contact-name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Jean Dupont"
            className={cn(inputBase, inputState(!!errors.name))}
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            {...register('email')}
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="jean@example.com"
            className={cn(inputBase, inputState(!!errors.email))}
          />
          <FieldError id="contact-email-error" message={errors.email?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Sujet <span aria-hidden="true">*</span>
        </label>
        <input
          {...register('subject')}
          id="contact-subject"
          required
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          placeholder="Mission freelance · Recrutement · Collaboration"
          className={cn(inputBase, inputState(!!errors.subject))}
        />
        <FieldError id="contact-subject-error" message={errors.subject?.message} />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          {...register('message')}
          id="contact-message"
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          rows={5}
          placeholder="Décrivez votre projet, votre besoin ou votre proposition..."
          className={cn(inputBase, 'resize-y', inputState(!!errors.message))}
        />
        <FieldError id="contact-message-error" message={errors.message?.message} />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
        >
          <AlertCircle size={16} aria-hidden="true" />
          Une erreur s&apos;est produite. Veuillez réessayer ou m&apos;écrire directement.
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === 'loading'} className="w-full">
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Envoyer le message
          </>
        )}
      </Button>
    </form>
  )
}
