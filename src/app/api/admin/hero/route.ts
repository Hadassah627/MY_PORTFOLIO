import { NextResponse } from 'next/server'
import { getHero, updateHero } from '@/lib/portfolio-service'

export async function GET() {
  const hero = await getHero()
  return NextResponse.json(hero)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const updated = await updateHero(body)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update hero' }, { status: 500 })
  }
}
