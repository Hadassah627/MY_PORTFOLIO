import { NextResponse } from 'next/server'
import { getSocialLinks, updateSocialLinks } from '@/lib/portfolio-service'

export async function GET() {
  const socials = await getSocialLinks()
  return NextResponse.json(socials)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const updated = await updateSocialLinks(body)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update social channels' }, { status: 500 })
  }
}
