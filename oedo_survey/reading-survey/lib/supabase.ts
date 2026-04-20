import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Response = {
  id?: number
  class_num: number
  q1: string
  q2: string
  q3: string[]
  q4: string
  q5: string
  q6: string
  q7: string
  q8: string
  q9: string
  q10: string
  created_at?: string
}
