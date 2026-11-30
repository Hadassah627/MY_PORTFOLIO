import { NextResponse } from 'next/server'
import { getSeoSettings, updateSeoSettings } from '@/lib/portfolio-service'

export async function GET() {
  const seo = await getSeoSettings()
  return NextResponse.json(seo)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const updated = await updateSeoSettings(body)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update SEO settings' }, { status: 500 })
  }
}
