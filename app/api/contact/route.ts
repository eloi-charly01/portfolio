import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  subject: z.string().min(3).max(200),
  message: z.string().min(20).max(2000),
  // Honeypot: must stay empty, bots fill it
  website: z.string().max(0).optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Silently accept bot submissions without sending anything
    if (body.website) {
      return NextResponse.json({ success: true })
    }

    const data = schema.parse(body)

    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL ?? 'nandry556@gmail.com',
      replyTo: data.email,
      subject: `[Portfolio] ${data.subject}`,
      text: [
        `Nom : ${data.name}`,
        `Email : ${data.email}`,
        '',
        data.message,
      ].join('\n'),
    })

    if (error) {
      console.error('[Contact] Resend error:', error)
      return NextResponse.json(
        { error: "Échec de l'envoi du message" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.issues },
        { status: 400 }
      )
    }
    return NextResponse.json({ error: 'Erreur interne du serveur' }, { status: 500 })
  }
}
