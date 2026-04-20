import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { class_num, q1, q2, q3, q4, q5, q6, q7, q8, q9, q10 } = body

    if (!class_num || class_num < 1 || class_num > 9) {
      return NextResponse.json({ error: '반을 선택해주세요.' }, { status: 400 })
    }

    const { error } = await supabase.from('responses').insert({
      class_num, q1, q2, q3, q4, q5, q6, q7, q8, q9, q10
    })

    if (error) throw error

    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
