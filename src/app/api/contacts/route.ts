import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

export async function POST(req: Request) {
  const { firstName, lastName, email, phone } = await req.json()
  if (!firstName || !lastName || !email) {
    return NextResponse.json({ error: 'First, Last, and Email are required.' }, { status: 400 })
  }
  const { error } = await supabaseAdmin
    .from('contacts')
    .insert([{ first_name: firstName, last_name: lastName, email, phone }])
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ ok: true }, { status: 201 })
}
