import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { updateProfile, getProfile } from '@/lib/portfolio-service'

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get('resume') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file received' }, { status: 400 })
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      return NextResponse.json({ error: 'Only PDF documents are allowed' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true })
    }

    const filename = `Hadassah_Kiran_Resume_${Date.now()}.pdf`
    const filePath = path.join(uploadsDir, filename)
    fs.writeFileSync(filePath, buffer)

    // Also persist as canonical /resume.pdf in public folder
    const canonicalPath = path.join(process.cwd(), 'public', 'resume.pdf')
    fs.writeFileSync(canonicalPath, buffer)

    const publicUrl = '/resume.pdf'

    await updateProfile({
      resume_url: publicUrl,
      resume_visible: true
    })

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename: file.name
    })
  } catch (error: any) {
    console.error('Resume upload error:', error)
    return NextResponse.json({ error: 'Failed to upload resume file' }, { status: 500 })
  }
}
