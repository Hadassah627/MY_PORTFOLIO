import { NextResponse } from 'next/server'
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client'

export const dynamic = 'force-dynamic'

export async function GET() {
  const hasUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL)
  const hasKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY)
  const configured = isSupabaseConfigured()

  let tableAccessible = false
  let statusMessage = 'Local database active'

  if (configured) {
    try {
      const { error } = await supabase.from('contact_messages').select('count', { count: 'exact', head: true })
      if (!error) {
        tableAccessible = true
        statusMessage = 'Supabase Cloud Database Connected & Ready'
      } else {
        statusMessage = `Supabase credentials detected, but table check returned: ${error.message}`
      }
    } catch (e: any) {
      statusMessage = `Supabase connection attempt failed: ${e?.message || 'Unknown network error'}`
    }
  } else {
    statusMessage = 'Supabase keys not yet configured in environment variables'
  }

  return NextResponse.json({
    status: tableAccessible ? 'CONNECTED' : (configured ? 'CONFIGURED_PENDING_TABLE' : 'NOT_CONFIGURED'),
    message: statusMessage,
    supabase: {
      configured,
      tableAccessible,
      hasUrl,
      hasKey
    },
    emailDelivery: {
      active: true,
      service: 'Web3Forms',
      forwardTo: 'kiranhadassah2@gmail.com'
    }
  })
}
