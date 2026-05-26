import { NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function GET() {
  const todos = store.getTodos()
  const contracts = store.getContracts()
  const pipeline = store.getPipeline()
  const brands = store.getBrands()
  const convs = store.getConversations()

  const pendingTodos = todos.filter(t => !t.done).length
  const pendingApproval = pipeline.filter(p => p.stage === 'revision').length
  const pendingPayment = contracts.filter(c => c.paymentStatus === 'Pendiente' || c.paymentStatus === 'Vencido')
  const overdueContracts = contracts.filter(c => c.contractStatus === 'Vencido' || c.paymentStatus === 'Vencido')
  const totalPendingAmount = pendingPayment.reduce((s, c) => s + c.amount, 0)
  const activeInfluencers = store.getInfluencers().filter(i => i.status === 'Activo').length
  const thisMonthPosts = store.getPosts().filter(p => p.status === 'publicado').length

  return NextResponse.json({
    pendingTodos, pendingApproval, totalPendingAmount, overdueCount: overdueContracts.length,
    activeInfluencers, thisMonthPosts, brands,
    unreadMessages: convs.filter(c => c.unread).length,
    alerts: [
      ...overdueContracts.slice(0, 2).map(c => ({ type: 'danger', text: `Pago vencido: @${c.influencerHandle} — ${c.brand}`, badge: c.brand.split(' ')[0] })),
      ...pipeline.filter(p => p.stage === 'revision').slice(0, 2).map(p => ({ type: 'warn', text: `Pendiente aprobación: "${p.title}"`, badge: p.brand.split(' ')[0] })),
    ]
  })
}
