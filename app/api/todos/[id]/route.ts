import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  if (body.action === 'toggle') return NextResponse.json(store.toggleTodo(id))
  return NextResponse.json({ error: 'unknown action' }, { status: 400 })
}
export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  store.deleteTodo(id)
  return NextResponse.json({ ok: true })
}
