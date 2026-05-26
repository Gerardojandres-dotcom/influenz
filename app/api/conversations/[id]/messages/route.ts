import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  store.markRead(id)
  const msg = store.addMessage(id, body)
  return NextResponse.json(msg)
}
