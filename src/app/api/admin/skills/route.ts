import { NextResponse } from 'next/server'
import { getSkills, getSkillCategories, addSkill, updateSkill, deleteSkill } from '@/lib/portfolio-service'

export async function GET() {
  const [skills, categories] = await Promise.all([getSkills(), getSkillCategories()])
  return NextResponse.json({ skills, categories })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateSkill(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addSkill(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to save skill' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteSkill(id)
  return NextResponse.json({ success: ok })
}
