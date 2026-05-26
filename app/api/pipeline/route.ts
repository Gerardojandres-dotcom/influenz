import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function GET() {
  return NextResponse.json(store.getPipeline())
}
export async function POST(req: NextRequest) {
  const body = await req.json()
  return NextResponse.json(store.addPipelineCard(body))
}
