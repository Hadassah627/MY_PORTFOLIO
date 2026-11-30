import { NextResponse } from 'next/server'
import { getResearchPapers, addResearchPaper, updateResearchPaper, deleteResearchPaper } from '@/lib/portfolio-service'

export async function GET() {
  const papers = await getResearchPapers()
  return NextResponse.json(papers)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateResearchPaper(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addResearchPaper(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to save research publication' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteResearchPaper(id)
  return NextResponse.json({ success: ok })
}
