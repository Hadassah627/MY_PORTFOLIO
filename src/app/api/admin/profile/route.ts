import { NextResponse } from 'next/server'
import { getProfile, updateProfile } from '@/lib/portfolio-service'

export async function GET() {
  const profile = await getProfile()
  return NextResponse.json(profile)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const updated = await updateProfile(body)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}
