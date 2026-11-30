import { NextResponse } from 'next/server'
import { getContactMessages, markMessageRead, deleteMessage } from '@/lib/portfolio-service'

export async function GET() {
  const msgs = await getContactMessages()
  return NextResponse.json(msgs)
}

export async function PATCH(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  const is_read = searchParams.get('is_read') === 'true'

  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })
  await markMessageRead(id, is_read)
  return NextResponse.json({ success: true })
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  await deleteMessage(id)
  return NextResponse.json({ success: true })
}
