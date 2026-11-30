import { NextResponse } from 'next/server'
import { z } from 'zod'
import { submitContactMessage } from '@/lib/portfolio-service'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters')
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validated = contactSchema.parse(body)

    const success = await submitContactMessage({
      sender_name: validated.name,
      sender_email: validated.email,
      subject: validated.subject,
      message: validated.message
    })

    if (!success) {
      return NextResponse.json({ error: 'Database storage failed.' }, { status: 500 })
    }

    // Optional: Auto-forward to owner's email via Web3Forms or custom webhook if configured
    const emailWebhook = process.env.NOTIFICATION_EMAIL_WEBHOOK || process.env.WEB3FORMS_ACCESS_KEY
    if (emailWebhook) {
      try {
        if (process.env.WEB3FORMS_ACCESS_KEY) {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              access_key: process.env.WEB3FORMS_ACCESS_KEY,
              to: 'kiranhadassah2@gmail.com',
              from_name: validated.name,
              subject: `[Portfolio Inquiry] ${validated.subject}`,
              email: validated.email,
              message: validated.message
            })
          })
        } else if (process.env.NOTIFICATION_EMAIL_WEBHOOK) {
          await fetch(process.env.NOTIFICATION_EMAIL_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              recipient: 'kiranhadassah2@gmail.com',
              sender_name: validated.name,
              sender_email: validated.email,
              subject: validated.subject,
              message: validated.message,
              timestamp: new Date().toISOString()
            })
          })
        }
      } catch (err) {
        console.warn('Background email dispatch failed:', err)
      }
    }

    return NextResponse.json({ success: true, message: 'Message sent and recorded successfully.' })
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 })
    }
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 })
  }
}
