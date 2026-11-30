import { NextResponse } from 'next/server'
import { getCertifications, addCertification, updateCertification, deleteCertification } from '@/lib/portfolio-service'

export async function GET() {
  const data = await getCertifications()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (body.id) {
      const updated = await updateCertification(body.id, body)
      return NextResponse.json(updated)
    } else {
      const created = await addCertification(body)
      return NextResponse.json(created)
    }
  } catch {
    return NextResponse.json({ error: 'Failed to save certification' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const ok = await deleteCertification(id)
  return NextResponse.json({ success: ok })
}
