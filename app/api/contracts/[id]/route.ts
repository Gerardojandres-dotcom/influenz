import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { paymentStatus } = await req.json()
  return NextResponse.json(store.updatePayment(id, paymentStatus))
}
