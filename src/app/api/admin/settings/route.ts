import { NextResponse } from 'next/server'
import { getWebsiteSettings, updateWebsiteSettings } from '@/lib/portfolio-service'

export async function GET() {
  const settings = await getWebsiteSettings()
  return NextResponse.json(settings)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const updated = await updateWebsiteSettings(body)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
