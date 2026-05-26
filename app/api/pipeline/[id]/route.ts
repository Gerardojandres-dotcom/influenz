import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { stage } = await req.json()
  return NextResponse.json(store.movePipelineCard(id, stage))
}
