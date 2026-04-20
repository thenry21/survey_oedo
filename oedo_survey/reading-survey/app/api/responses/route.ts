import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const classNum = searchParams.get('class')

  let query = supabase
    .from('responses')
    .select('*')
    .order('created_at', { ascending: false })

  if (classNum) {
    query = query.eq('class_num', parseInt(classNum))
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ data }, {
    headers: { 'Cache-Control': 'no-store' }
  })
}
