import { NextResponse } from 'next/server'
import { getAbout, updateAbout } from '@/lib/portfolio-service'

export async function GET() {
  const about = await getAbout()
  return NextResponse.json(about)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const updated = await updateAbout(body)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update about content' }, { status: 500 })
  }
}
