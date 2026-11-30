import { NextResponse } from 'next/server'
import { getEducation, addEducation, updateEducation, deleteEducation } from '@/lib/portfolio-service'

export async function GET() {
  const edu = await getEducation()
  return NextResponse.json(edu)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateEducation(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addEducation(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to save education' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteEducation(id)
  return NextResponse.json({ success: ok })
}
