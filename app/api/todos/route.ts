import { NextRequest, NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function GET() {
  return NextResponse.json(store.getTodos())
}
export async function POST(req: NextRequest) {
  const body = await req.json()
  const todo = store.addTodo(body)
  return NextResponse.json(todo)
}
