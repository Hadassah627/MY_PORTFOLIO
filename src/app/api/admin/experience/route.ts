import { NextResponse } from 'next/server'
import { getExperience, addExperience, updateExperience, deleteExperience } from '@/lib/portfolio-service'

export async function GET() {
  const exp = await getExperience()
  return NextResponse.json(exp)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateExperience(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addExperience(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to save experience' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteExperience(id)
  return NextResponse.json({ success: ok })
}
