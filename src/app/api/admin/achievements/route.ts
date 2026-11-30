import { NextResponse } from 'next/server'
import { getAchievements, addAchievement, updateAchievement, deleteAchievement } from '@/lib/portfolio-service'

export async function GET() {
  const data = await getAchievements()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateAchievement(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addAchievement(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to save achievement' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteAchievement(id)
  return NextResponse.json({ success: ok })
}
