import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function GET() {
  return NextResponse.json(store.getInfluencers())
}
export async function POST(req: NextRequest) {
  const body = await req.json()
  return NextResponse.json(store.addInfluencer(body))
}
