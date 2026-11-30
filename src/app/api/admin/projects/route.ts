import { NextResponse } from 'next/server'
import { getProjects, addProject, updateProject, deleteProject } from '@/lib/portfolio-service'

export async function GET() {
  const projects = await getProjects()
  return NextResponse.json(projects)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateProject(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addProject(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to process project' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteProject(id)
  return NextResponse.json({ success: ok })
}
