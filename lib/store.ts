export type Brand = { id: string; name: string; color: string; budget: number; spent: number }
export type Influencer = {
  id: string; name: string; handle: string; platforms: string[]
  followers: string; engagementRate: string; ratePerPost: number
  status: 'Activo' | 'Negociando' | 'Inactivo'
  brands: string[]; avatar: string; avatarColor: string; rating: number
}
export type Todo = {
  id: string; title: string; brand: string; priority: 'Alta' | 'Media' | 'Baja'
  dueDate: string; done: boolean; createdAt: string
}
export type Post = {
  id: string; date: string; platform: 'ig' | 'tt'
  influencerHandle: string; brand: string
  status: 'publicado' | 'pendiente' | 'rechazado'; title: string
}
export type PipelineCard = {
  id: string; title: string; influencerHandle: string
  platform: 'ig' | 'tt'; brand: string
  stage: 'brief' | 'revision' | 'aprobado' | 'publicado'
  dueDate: string; notes: string
}
export type Contract = {
  id: string; influencerHandle: string; brand: string
  amount: number; platform: 'ig' | 'tt'
  contractStatus: 'Firmado' | 'Pendiente' | 'Vencido'
  paymentStatus: 'Pagado' | 'Pendiente' | 'Vencido'
  postsCompleted: number; postsTotal: number
  startDate: string; endDate: string
}
export type Message = { id: string; dir: 'in' | 'out'; text: string; time: string }
export type Conversation = {
  id: string; influencerId: string; handle: string; name: string
  brand: string; meta: string; avatar: string; unread: boolean
  messages: Message[]
}

function uid() { return Math.random().toString(36).slice(2, 9) }

const brands: Brand[] = [
  { id: 'nova', name: 'Nova Beauty', color: '#3ecf8e', budget: 18000, spent: 12400 },
  { id: 'flux', name: 'Flux Drinks', color: '#f5a623', budget: 10000, spent: 7800 },
  { id: 'sona', name: 'Sona Ropa', color: '#5ba4f5', budget: 15000, spent: 5200 },
  { id: 'kuro', name: 'Kuro Tech', color: '#f06b4f', budget: 12000, spent: 6800 },
]

const influencers: Influencer[] = [
  { id: '1', name: 'Lucia Benítez', handle: 'lucia_beauty', platforms: ['ig'], followers: '245K', engagementRate: '6.2%', ratePerPost: 1200, status: 'Activo', brands: ['Nova Beauty'], avatar: 'LB', avatarColor: '#3ecf8e', rating: 5 },
  { id: '2', name: 'Pedro Flores', handle: 'pedro_fitness', platforms: ['ig', 'tt'], followers: '189K', engagementRate: '8.1%', ratePerPost: 900, status: 'Activo', brands: ['Flux Drinks'], avatar: 'PF', avatarColor: '#f5a623', rating: 4 },
  { id: '3', name: 'Sofia Medina', handle: 'sofia_moda', platforms: ['ig'], followers: '312K', engagementRate: '4.5%', ratePerPost: 1500, status: 'Activo', brands: ['Sona Ropa'], avatar: 'SM', avatarColor: '#9b7ff4', rating: 5 },
  { id: '4', name: 'Mateo García', handle: 'mateo_gamer', platforms: ['tt'], followers: '521K', engagementRate: '9.3%', ratePerPost: 2000, status: 'Activo', brands: ['Kuro Tech'], avatar: 'MG', avatarColor: '#f06b4f', rating: 4 },
  { id: '5', name: 'Ana Fontaine', handle: 'ana_foodie', platforms: ['ig', 'tt'], followers: '98K', engagementRate: '11.2%', ratePerPost: 700, status: 'Negociando', brands: ['Flux Drinks', 'Sona Ropa'], avatar: 'AF', avatarColor: '#f5a623', rating: 3 },
  { id: '6', name: 'Valeria Fuentes', handle: 'valeria_fit', platforms: ['ig'], followers: '156K', engagementRate: '7.8%', ratePerPost: 1100, status: 'Activo', brands: ['Nova Beauty'], avatar: 'VF', avatarColor: '#5ba4f5', rating: 5 },
  { id: '7', name: 'Carlos Torres', handle: 'carlos_travel', platforms: ['ig', 'tt'], followers: '203K', engagementRate: '5.4%', ratePerPost: 1300, status: 'Inactivo', brands: ['Sona Ropa'], avatar: 'CT', avatarColor: '#888', rating: 3 },
  { id: '8', name: 'Camila Lagos', handle: 'camila_lifestyle', platforms: ['ig'], followers: '178K', engagementRate: '6.9%', ratePerPost: 1000, status: 'Activo', brands: ['Nova Beauty'], avatar: 'CL', avatarColor: '#e87caa', rating: 4 },
  { id: '9', name: 'Lucas Técnico', handle: 'lucas_tech', platforms: ['tt'], followers: '445K', engagementRate: '7.1%', ratePerPost: 1800, status: 'Activo', brands: ['Kuro Tech'], avatar: 'LT', avatarColor: '#f06b4f', rating: 4 },
]

const todos: Todo[] = [
  { id: uid(), title: 'Enviar brief de verano a @camila_lifestyle', brand: 'Nova Beauty', priority: 'Alta', dueDate: '2026-05-28', done: false, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Revisar y aprobar reels de @pedro_fitness', brand: 'Flux Drinks', priority: 'Alta', dueDate: '2026-05-27', done: false, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Firmar contrato con @sofia_moda — campaña Q3', brand: 'Sona Ropa', priority: 'Alta', dueDate: '2026-05-30', done: false, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Enviar pago $1,500 a @lucas_tech — mayo', brand: 'Kuro Tech', priority: 'Alta', dueDate: '2026-05-26', done: false, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Coordinar sesión de fotos con @valeria_fit', brand: 'Nova Beauty', priority: 'Media', dueDate: '2026-06-02', done: false, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Actualizar métricas de campaña Q1', brand: 'Flux Drinks', priority: 'Media', dueDate: '2026-06-05', done: true, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Revisar tarifas renovación @ana_foodie', brand: 'Sona Ropa', priority: 'Media', dueDate: '2026-06-10', done: false, createdAt: new Date().toISOString() },
  { id: uid(), title: 'Onboarding 3 nuevos influencers', brand: 'Nova Beauty', priority: 'Baja', dueDate: '2026-06-15', done: true, createdAt: new Date().toISOString() },
]

const posts: Post[] = [
  { id: uid(), date: '2026-05-03', platform: 'ig', influencerHandle: 'lucia_beauty', brand: 'Nova Beauty', status: 'publicado', title: 'Reel skincare mañana' },
  { id: uid(), date: '2026-05-05', platform: 'tt', influencerHandle: 'mateo_gamer', brand: 'Kuro Tech', status: 'publicado', title: 'Unboxing auriculares' },
  { id: uid(), date: '2026-05-10', platform: 'ig', influencerHandle: 'pedro_fitness', brand: 'Flux Drinks', status: 'publicado', title: 'Review bebida proteína' },
  { id: uid(), date: '2026-05-14', platform: 'ig', influencerHandle: 'valeria_fit', brand: 'Nova Beauty', status: 'publicado', title: 'Look natural nova' },
  { id: uid(), date: '2026-05-21', platform: 'ig', influencerHandle: 'lucia_beauty', brand: 'Nova Beauty', status: 'publicado', title: 'Tutorial maquillaje' },
  { id: uid(), date: '2026-05-22', platform: 'tt', influencerHandle: 'pedro_fitness', brand: 'Flux Drinks', status: 'publicado', title: 'Rutina mañana + flux' },
  { id: uid(), date: '2026-05-26', platform: 'ig', influencerHandle: 'sofia_moda', brand: 'Sona Ropa', status: 'pendiente', title: 'Outfit primavera' },
  { id: uid(), date: '2026-05-26', platform: 'tt', influencerHandle: 'ana_foodie', brand: 'Flux Drinks', status: 'pendiente', title: 'Receta con flux' },
  { id: uid(), date: '2026-05-27', platform: 'ig', influencerHandle: 'camila_lifestyle', brand: 'Nova Beauty', status: 'pendiente', title: 'Reel verano nova' },
  { id: uid(), date: '2026-05-28', platform: 'tt', influencerHandle: 'mateo_gamer', brand: 'Kuro Tech', status: 'pendiente', title: 'Setup gaming 2026' },
  { id: uid(), date: '2026-05-30', platform: 'ig', influencerHandle: 'lucia_beauty', brand: 'Nova Beauty', status: 'pendiente', title: 'Rutina noche nova' },
  { id: uid(), date: '2026-05-31', platform: 'tt', influencerHandle: 'pedro_fitness', brand: 'Flux Drinks', status: 'pendiente', title: 'Cardio + flux energy' },
]

const pipeline: PipelineCard[] = [
  { id: uid(), title: 'Reel verano colección nova', influencerHandle: 'camila_lifestyle', platform: 'ig', brand: 'Nova Beauty', stage: 'brief', dueDate: '2026-05-28', notes: '' },
  { id: uid(), title: 'Video review skincare kit', influencerHandle: 'lucia_beauty', platform: 'ig', brand: 'Nova Beauty', stage: 'brief', dueDate: '2026-05-30', notes: '' },
  { id: uid(), title: 'TikTok lanzamiento energética', influencerHandle: 'pedro_fitness', platform: 'tt', brand: 'Flux Drinks', stage: 'revision', dueDate: '2026-05-27', notes: 'Pendiente aprobación' },
  { id: uid(), title: 'Post outfit primavera', influencerHandle: 'sofia_moda', platform: 'ig', brand: 'Sona Ropa', stage: 'revision', dueDate: '2026-05-29', notes: '' },
  { id: uid(), title: 'Receta con bebida flux', influencerHandle: 'ana_foodie', platform: 'ig', brand: 'Flux Drinks', stage: 'revision', dueDate: '2026-05-31', notes: '' },
  { id: uid(), title: 'Unboxing auriculares pro', influencerHandle: 'mateo_gamer', platform: 'tt', brand: 'Kuro Tech', stage: 'aprobado', dueDate: '2026-05-26', notes: '' },
  { id: uid(), title: 'Look noche con nova', influencerHandle: 'valeria_fit', platform: 'ig', brand: 'Nova Beauty', stage: 'aprobado', dueDate: '2026-06-01', notes: '' },
  { id: uid(), title: 'Setup gaming kuro', influencerHandle: 'lucas_tech', platform: 'tt', brand: 'Kuro Tech', stage: 'publicado', dueDate: '2026-05-28', notes: '' },
  { id: uid(), title: 'Haul moda Sona ropa', influencerHandle: 'carlos_travel', platform: 'ig', brand: 'Sona Ropa', stage: 'publicado', dueDate: '2026-06-03', notes: '' },
]

const contracts: Contract[] = [
  { id: uid(), influencerHandle: 'lucia_beauty', brand: 'Nova Beauty', amount: 1200, platform: 'ig', contractStatus: 'Firmado', paymentStatus: 'Pagado', postsCompleted: 2, postsTotal: 3, startDate: '2026-05-01', endDate: '2026-05-31' },
  { id: uid(), influencerHandle: 'pedro_fitness', brand: 'Flux Drinks', amount: 900, platform: 'tt', contractStatus: 'Firmado', paymentStatus: 'Vencido', postsCompleted: 1, postsTotal: 2, startDate: '2026-05-01', endDate: '2026-05-31' },
  { id: uid(), influencerHandle: 'sofia_moda', brand: 'Sona Ropa', amount: 1500, platform: 'ig', contractStatus: 'Pendiente', paymentStatus: 'Pendiente', postsCompleted: 0, postsTotal: 3, startDate: '2026-06-01', endDate: '2026-06-30' },
  { id: uid(), influencerHandle: 'mateo_gamer', brand: 'Kuro Tech', amount: 2000, platform: 'tt', contractStatus: 'Firmado', paymentStatus: 'Pendiente', postsCompleted: 1, postsTotal: 4, startDate: '2026-05-15', endDate: '2026-06-15' },
  { id: uid(), influencerHandle: 'valeria_fit', brand: 'Nova Beauty', amount: 1100, platform: 'ig', contractStatus: 'Firmado', paymentStatus: 'Pagado', postsCompleted: 3, postsTotal: 3, startDate: '2026-05-01', endDate: '2026-05-31' },
  { id: uid(), influencerHandle: 'camila_lifestyle', brand: 'Nova Beauty', amount: 1000, platform: 'ig', contractStatus: 'Firmado', paymentStatus: 'Pendiente', postsCompleted: 1, postsTotal: 2, startDate: '2026-05-10', endDate: '2026-06-10' },
  { id: uid(), influencerHandle: 'lucas_tech', brand: 'Kuro Tech', amount: 1800, platform: 'tt', contractStatus: 'Firmado', paymentStatus: 'Vencido', postsCompleted: 2, postsTotal: 3, startDate: '2026-05-01', endDate: '2026-05-31' },
]

const conversations: Conversation[] = [
  { id: '1', influencerId: '1', handle: 'lucia_beauty', name: 'Lucia Benítez', brand: 'Nova Beauty', meta: 'Instagram · Activo', avatar: 'LB', unread: true, messages: [
    { id: uid(), dir: 'in', text: 'Hola! Ya vi el brief, se ve bien. Tengo algunas dudas sobre el tono.', time: '10:30' },
    { id: uid(), dir: 'out', text: 'El tono tiene que ser fresco pero profesional, alineado con la campaña de verano.', time: '10:45' },
    { id: uid(), dir: 'in', text: '¿El video puede ser de 45 segundos o tiene que ser exactamente 30?', time: '11:02' },
    { id: uid(), dir: 'out', text: 'Puede ser entre 30 y 60 segundos. Lo importante es que el producto aparezca en los primeros 5 segundos.', time: '11:10' },
    { id: uid(), dir: 'in', text: 'Listo, te mando el borrador mañana.', time: '11:15' },
  ]},
  { id: '2', influencerId: '2', handle: 'pedro_fitness', name: 'Pedro Flores', brand: 'Flux Drinks', meta: 'TikTok · Activo', avatar: 'PF', unread: false, messages: [
    { id: uid(), dir: 'in', text: 'El contenido está aprobado de mi lado. Solo una pregunta sobre el pago.', time: 'Ayer' },
    { id: uid(), dir: 'out', text: 'El pago se procesa a los 5 días hábiles después de la publicación.', time: 'Ayer' },
    { id: uid(), dir: 'in', text: '¿El pago se hace por transferencia?', time: 'Ayer' },
  ]},
  { id: '3', influencerId: '3', handle: 'sofia_moda', name: 'Sofia Medina', brand: 'Sona Ropa', meta: 'Instagram · Negociando', avatar: 'SM', unread: true, messages: [
    { id: uid(), dir: 'in', text: 'Buenos días. Me gustaría ajustar la tarifa para la nueva campaña.', time: 'hace 2d' },
    { id: uid(), dir: 'out', text: 'Entendido Sofia. ¿Puedes compartirme lo que tienes en mente?', time: 'hace 2d' },
    { id: uid(), dir: 'in', text: 'Necesito que revisemos las tarifas, el mercado ha cambiado bastante.', time: 'hace 1d' },
  ]},
  { id: '4', influencerId: '4', handle: 'mateo_gamer', name: 'Mateo García', brand: 'Kuro Tech', meta: 'TikTok · Activo', avatar: 'MG', unread: false, messages: [
    { id: uid(), dir: 'out', text: 'Mateo, el video del unboxing está perfecto. Ya fue aprobado por el cliente.', time: 'hace 3d' },
    { id: uid(), dir: 'in', text: 'El unboxing quedó increíble! Fue muy natural grabar con ese producto.', time: 'hace 3d' },
  ]},
]

export const store = {
  getBrands: () => [...brands],
  getInfluencers: () => [...influencers],
  addInfluencer: (inf: Omit<Influencer, 'id'>) => { const n = { ...inf, id: uid() }; influencers.push(n); return n },

  getTodos: () => [...todos],
  addTodo: (t: Omit<Todo, 'id' | 'createdAt'>) => { const n = { ...t, id: uid(), createdAt: new Date().toISOString() }; todos.unshift(n); return n },
  toggleTodo: (id: string) => { const t = todos.find(x => x.id === id); if (t) t.done = !t.done; return t },
  deleteTodo: (id: string) => { const i = todos.findIndex(x => x.id === id); if (i >= 0) todos.splice(i, 1) },

  getPosts: () => [...posts],
  addPost: (p: Omit<Post, 'id'>) => { const n = { ...p, id: uid() }; posts.push(n); return n },

  getPipeline: () => [...pipeline],
  addPipelineCard: (c: Omit<PipelineCard, 'id'>) => { const n = { ...c, id: uid() }; pipeline.push(n); return n },
  movePipelineCard: (id: string, stage: PipelineCard['stage']) => { const c = pipeline.find(x => x.id === id); if (c) c.stage = stage; return c },

  getContracts: () => [...contracts],
  addContract: (c: Omit<Contract, 'id'>) => { const n = { ...c, id: uid() }; contracts.push(n); return n },
  updatePayment: (id: string, status: Contract['paymentStatus']) => { const c = contracts.find(x => x.id === id); if (c) c.paymentStatus = status; return c },

  getConversations: () => conversations.map(c => ({ ...c, messages: [...c.messages] })),
  addMessage: (convId: string, msg: Omit<Message, 'id'>) => {
    const c = conversations.find(x => x.id === convId)
    if (c) { const m = { ...msg, id: uid() }; c.messages.push(m); c.unread = msg.dir === 'in'; return m }
  },
  markRead: (convId: string) => { const c = conversations.find(x => x.id === convId); if (c) c.unread = false },
}
