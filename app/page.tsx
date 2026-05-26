'use client'
import { useState, useEffect, useRef } from 'react'
import { LayoutDashboard, CheckSquare, Calendar, GitBranch, Users, FileText, MessageCircle, Bell, Plus, ChevronLeft, ChevronRight, Trash2, Send } from 'lucide-react'

type Brand = { id: string; name: string; color: string; budget: number; spent: number }
type Influencer = { id: string; name: string; handle: string; platforms: string[]; followers: string; engagementRate: string; ratePerPost: number; status: string; brands: string[]; avatar: string; avatarColor: string; rating: number }
type Todo = { id: string; title: string; brand: string; priority: string; dueDate: string; done: boolean }
type Post = { id: string; date: string; platform: string; influencerHandle: string; brand: string; status: string; title: string }
type PipelineCard = { id: string; title: string; influencerHandle: string; platform: string; brand: string; stage: string; dueDate: string }
type Contract = { id: string; influencerHandle: string; brand: string; amount: number; platform: string; contractStatus: string; paymentStatus: string; postsCompleted: number; postsTotal: number }
type Message = { id: string; dir: string; text: string; time: string }
type Conversation = { id: string; handle: string; name: string; brand: string; meta: string; avatar: string; unread: boolean; messages: Message[] }

const C = { purple:'#9b7ff4',purpleBg:'#1e1a2e',purpleDim:'#6b54d4',teal:'#3ecf8e',tealBg:'#0f2420',amber:'#f5a623',amberBg:'#241a08',blue:'#5ba4f5',blueBg:'#0f1c2e',coral:'#f06b4f',coralBg:'#231410',pink:'#e87caa',pinkBg:'#221018' }
const brandColors: Record<string,string> = {'Nova Beauty':C.teal,'Flux Drinks':C.amber,'Sona Ropa':C.blue,'Kuro Tech':C.coral}
const brandBg: Record<string,string> = {'Nova Beauty':C.tealBg,'Flux Drinks':C.amberBg,'Sona Ropa':C.blueBg,'Kuro Tech':C.coralBg}

const card: React.CSSProperties = {background:'#161719',border:'1px solid #2e2f33',borderRadius:10,padding:'14px 16px'}
const btn: React.CSSProperties = {display:'inline-flex',alignItems:'center',gap:6,padding:'6px 12px',borderRadius:8,border:'1px solid #3a3b40',background:'#1e1f22',color:'#9a9ba3',cursor:'pointer',fontSize:12,fontFamily:'DM Sans,sans-serif',fontWeight:500,transition:'all .15s'}
const btnPrimary: React.CSSProperties = {background:C.purple,border:`1px solid ${C.purple}`,color:'#fff'}
const inp: React.CSSProperties = {padding:'7px 10px',width:'100%',borderRadius:8}
const sel: React.CSSProperties = {padding:'6px 10px',borderRadius:8}
const badge = (bg:string,color:string): React.CSSProperties => ({background:bg,color,fontSize:10,padding:'2px 7px',borderRadius:8,fontWeight:600,display:'inline-block',fontFamily:'DM Mono,monospace'})

function Av({t,c,s=32}:{t:string;c:string;s?:number}){return <div style={{width:s,height:s,borderRadius:'50%',background:c+'22',color:c,display:'flex',alignItems:'center',justifyContent:'center',fontSize:s*.38,fontWeight:600,flexShrink:0}}>{t}</div>}

function SBadge({status}:{status:string}){
  const m:Record<string,[string,string]>={Firmado:[C.tealBg,C.teal],Pagado:[C.tealBg,C.teal],Pendiente:[C.amberBg,C.amber],Negociando:[C.amberBg,C.amber],Vencido:[C.coralBg,C.coral],Activo:[C.tealBg,C.teal],Inactivo:['#26272b','#5a5b63'],publicado:[C.tealBg,C.teal],pendiente:[C.amberBg,C.amber]}
  const [bg,color]=m[status]||['#26272b','#9a9ba3']
  return <span style={badge(bg,color)}>{status}</span>
}

function Dashboard({onNav}:{onNav:(p:string)=>void}){
  const [d,setD]=useState<Record<string,unknown>|null>(null)
  useEffect(()=>{fetch('/api/dashboard').then(r=>r.json()).then(setD)},[])
  if(!d) return <div style={{color:'#5a5b63',padding:32}}>Cargando...</div>
  const stats=[{label:'Influencers activos',value:d.activeInfluencers as number,color:C.purple},{label:'Posts publicados',value:d.thisMonthPosts as number,color:C.teal},{label:'Pendiente aprobar',value:d.pendingApproval as number,color:C.amber},{label:'Pagos pendientes',value:`$${((d.totalPendingAmount as number)||0).toLocaleString()}`,color:C.coral}]
  const brands=d.brands as Brand[]
  const alerts=d.alerts as {type:string;text:string;badge:string}[]
  return(
    <div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10,marginBottom:16}}>
        {stats.map(s=>(
          <div key={s.label} style={card}>
            <div style={{fontSize:10,fontWeight:600,color:'#5a5b63',textTransform:'uppercase',letterSpacing:'.05em',marginBottom:6}}>{s.label}</div>
            <div style={{fontSize:22,fontWeight:600,color:s.color,letterSpacing:'-.5px',fontFamily:'DM Mono,monospace'}}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:12}}>
        <div style={card}>
          <div style={{fontSize:12,fontWeight:600,color:'#e8e9ec',marginBottom:12,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            Alertas activas
            <button onClick={()=>onNav('contracts')} style={{...btn,padding:'3px 8px',fontSize:11}}>Ver contratos →</button>
          </div>
          {alerts?.map((a,i)=>(
            <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'7px 10px',background:'#1e1f22',borderRadius:7,marginBottom:6,borderLeft:`3px solid ${a.type==='danger'?C.coral:C.amber}`}}>
              <div style={{flex:1,fontSize:12,color:'#9a9ba3'}}>{a.text}</div>
              <span style={badge(a.type==='danger'?C.coralBg:C.amberBg,a.type==='danger'?C.coral:C.amber)}>{a.badge}</span>
            </div>
          ))}
          {alerts?.length===0 && <div style={{color:'#5a5b63',fontSize:12}}>Sin alertas activas 🎉</div>}
        </div>
        <div style={card}>
          <div style={{fontSize:12,fontWeight:600,color:'#e8e9ec',marginBottom:12}}>Presupuesto por marca</div>
          {brands?.map(b=>{
            const pct=Math.round((b.spent/b.budget)*100)
            const color=brandColors[b.name]||C.purple
            return(
              <div key={b.id} style={{marginBottom:12}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
                  <span style={{display:'flex',alignItems:'center',gap:6,fontSize:12,fontWeight:500,color:'#e8e9ec'}}>
                    <div style={{width:7,height:7,borderRadius:'50%',background:color}}/>
                    {b.name}
                  </span>
                  <span style={{fontSize:11,color:'#5a5b63',fontFamily:'DM Mono,monospace'}}>${b.spent.toLocaleString()} / ${b.budget.toLocaleString()}</span>
                </div>
                <div style={{height:4,background:'#26272b',borderRadius:2,overflow:'hidden'}}>
                  <div style={{width:`${pct}%`,height:'100%',background:color,borderRadius:2,transition:'width .5s'}}/>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div style={card}>
        <div style={{fontSize:12,fontWeight:600,color:'#e8e9ec',marginBottom:12}}>Accesos rápidos</div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          {[['Pipeline','pipeline'],['To-do list','todo'],['Calendario','calendar'],['Influencers','influencers'],['Contratos','contracts'],['Mensajes','comms']].map(([l,n])=>(
            <button key={n} onClick={()=>onNav(n)} style={{...btn,padding:'7px 14px'}}>{l} →</button>
          ))}
        </div>
      </div>
    </div>
  )
}

function TodoPanel(){
  const [todos,setTodos]=useState<Todo[]>([])
  const [input,setInput]=useState('')
  const [bf,setBf]=useState('all')
  const [pf,setPf]=useState('all')
  const [brand,setBrand]=useState('Nova Beauty')
  const [priority,setPriority]=useState('Media')
  useEffect(()=>{fetch('/api/todos').then(r=>r.json()).then(setTodos)},[])
  const add=async()=>{
    if(!input.trim())return
    const t=await fetch('/api/todos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:input,brand,priority,dueDate:new Date(Date.now()+7*86400000).toISOString().slice(0,10),done:false})}).then(r=>r.json())
    setTodos(prev=>[t,...prev]);setInput('')
  }
  const toggle=async(id:string)=>{
    await fetch(`/api/todos/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'toggle'})})
    setTodos(prev=>prev.map(t=>t.id===id?{...t,done:!t.done}:t))
  }
  const del=async(id:string)=>{
    await fetch(`/api/todos/${id}`,{method:'DELETE'})
    setTodos(prev=>prev.filter(t=>t.id!==id))
  }
  const filtered=todos.filter(t=>(bf==='all'||t.brand===bf)&&(pf==='all'||t.priority===pf))
  const pending=filtered.filter(t=>!t.done)
  const done=filtered.filter(t=>t.done)
  const priColor:Record<string,[string,string]>={Alta:[C.coralBg,C.coral],Media:[C.amberBg,C.amber],Baja:[C.tealBg,C.teal]}
  return(
    <div>
      <div style={{...card,marginBottom:12}}>
        <div style={{display:'flex',gap:8,marginBottom:8}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&add()} placeholder="Nueva tarea — Enter para agregar" style={{...inp,flex:1}}/>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <select value={brand} onChange={e=>setBrand(e.target.value)} style={sel}>
            {['Nova Beauty','Flux Drinks','Sona Ropa','Kuro Tech'].map(b=><option key={b}>{b}</option>)}
          </select>
          <select value={priority} onChange={e=>setPriority(e.target.value)} style={sel}>
            {['Alta','Media','Baja'].map(p=><option key={p}>{p}</option>)}
          </select>
          <button onClick={add} style={{...btn,...btnPrimary,marginLeft:'auto'}}><Plus size={14}/>Agregar</button>
        </div>
      </div>
      <div style={{display:'flex',gap:8,marginBottom:12}}>
        <select value={bf} onChange={e=>setBf(e.target.value)} style={sel}>
          <option value="all">Todas las marcas</option>
          {['Nova Beauty','Flux Drinks','Sona Ropa','Kuro Tech'].map(b=><option key={b}>{b}</option>)}
        </select>
        <select value={pf} onChange={e=>setPf(e.target.value)} style={sel}>
          <option value="all">Todas las prioridades</option>
          {['Alta','Media','Baja'].map(p=><option key={p}>{p}</option>)}
        </select>
        <div style={{marginLeft:'auto',fontSize:12,color:'#5a5b63',alignSelf:'center'}}>{pending.length} pendientes · {done.length} completadas</div>
      </div>
      {[{label:'Pendientes',items:pending},{label:'Completadas',items:done}].map(({label,items})=>items.length>0&&(
        <div key={label} style={{marginBottom:16}}>
          <div style={{fontSize:10,fontWeight:600,color:'#5a5b63',textTransform:'uppercase',letterSpacing:'.05em',marginBottom:6}}>
            {label} <span style={{background:'#26272b',padding:'1px 6px',borderRadius:8,marginLeft:4,fontFamily:'DM Mono,monospace'}}>{items.length}</span>
          </div>
          {items.map(t=>(
            <div key={t.id} onClick={()=>toggle(t.id)} style={{display:'flex',alignItems:'flex-start',gap:10,padding:'9px 12px',background:'#161719',border:'1px solid #2e2f33',borderRadius:8,marginBottom:5,cursor:'pointer',opacity:t.done?.5:1}}>
              <div style={{width:15,height:15,borderRadius:4,border:t.done?'none':'1.5px solid #3a3b40',background:t.done?C.teal:'none',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1}}>
                {t.done&&<span style={{color:'#fff',fontSize:10,fontWeight:700}}>✓</span>}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:12.5,color:'#e8e9ec',fontWeight:500,textDecoration:t.done?'line-through':'none'}}>{t.title}</div>
                <div style={{display:'flex',gap:6,marginTop:4}}>
                  <span style={badge(...priColor[t.priority]||['#26272b','#9a9ba3'])}>{t.priority}</span>
                  <span style={badge(brandBg[t.brand]||'#1e1a2e',brandColors[t.brand]||C.purple)}>{t.brand}</span>
                </div>
              </div>
              <div style={{fontSize:11,color:'#5a5b63',fontFamily:'DM Mono,monospace',flexShrink:0,alignSelf:'center'}}>{t.dueDate?.slice(5).replace('-','/')}</div>
              <button onClick={e=>{e.stopPropagation();del(t.id)}} style={{...btn,padding:'4px',border:'none',background:'none',color:'#5a5b63'}}><Trash2 size={13}/></button>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function CalendarPanel(){
  const [posts,setPosts]=useState<Post[]>([])
  const [date,setDate]=useState(new Date(2026,4,1))
  const [igOn,setIgOn]=useState(true)
  const [ttOn,setTtOn]=useState(true)
  useEffect(()=>{fetch('/api/posts').then(r=>r.json()).then(setPosts)},[])
  const months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']
  const days=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb']
  const today=new Date()
  const firstDay=new Date(date.getFullYear(),date.getMonth(),1).getDay()
  const totalDays=new Date(date.getFullYear(),date.getMonth()+1,0).getDate()
  const prevTotal=new Date(date.getFullYear(),date.getMonth(),0).getDate()
  const cells=[]
  for(let i=0;i<42;i++){
    if(i<firstDay) cells.push({day:prevTotal-(firstDay-i-1),cur:false,today:false})
    else if(i-firstDay+1>totalDays) cells.push({day:i-firstDay+1-totalDays,cur:false,today:false})
    else{const d=i-firstDay+1;cells.push({day:d,cur:true,today:date.getFullYear()===today.getFullYear()&&date.getMonth()===today.getMonth()&&d===today.getDate()})}
  }
  return(
    <div>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
        <div style={{display:'flex',gap:4}}>
          <button onClick={()=>setDate(new Date(date.getFullYear(),date.getMonth()-1,1))} style={btn}><ChevronLeft size={14}/></button>
          <button onClick={()=>setDate(new Date(date.getFullYear(),date.getMonth()+1,1))} style={btn}><ChevronRight size={14}/></button>
        </div>
        <div style={{fontSize:15,fontWeight:600,letterSpacing:'-.3px'}}>{months[date.getMonth()]} {date.getFullYear()}</div>
        <div style={{display:'flex',gap:6,marginLeft:'auto'}}>
          {([[igOn,setIgOn,'Instagram',C.pink,C.pinkBg],[ttOn,setTtOn,'TikTok',C.teal,C.tealBg]] as [boolean,React.Dispatch<React.SetStateAction<boolean>>,string,string,string][]).map(([on,set,label,color,bg])=>(
            <button key={label} onClick={()=>set(!on)} style={{padding:'4px 10px',borderRadius:20,border:`1px solid ${on?color:'#2e2f33'}`,background:on?bg:'#161719',color:on?color:'#5a5b63',fontSize:11,cursor:'pointer',fontWeight:500,transition:'all .15s'}}>{label}</button>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:1,background:'#2e2f33',borderRadius:10,overflow:'hidden'}}>
        {days.map(d=><div key={d} style={{background:'#161719',padding:'6px',textAlign:'center',fontSize:10,fontWeight:600,color:'#5a5b63',textTransform:'uppercase',letterSpacing:'.05em'}}>{d}</div>)}
        {cells.map((cell,i)=>{
          const dStr=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(cell.day).padStart(2,'0')}`
          const dayPosts=cell.cur?posts.filter(p=>p.date===dStr&&((p.platform==='ig'&&igOn)||(p.platform==='tt'&&ttOn))):[]
          return(
            <div key={i} style={{background:cell.today?'#1e1f22':'#161719',minHeight:80,padding:6,opacity:cell.cur?1:.35}}>
              <div style={{fontSize:11,color:cell.today?C.purple:'#5a5b63',background:cell.today?C.purpleBg:'none',borderRadius:'50%',width:18,height:18,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:3,fontFamily:'DM Mono,monospace'}}>{cell.day}</div>
              {dayPosts.map(p=>(
                <div key={p.id} title={p.title} style={{fontSize:10,padding:'2px 5px',borderRadius:3,marginBottom:2,overflow:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis',fontWeight:500,cursor:'pointer',background:p.platform==='ig'?C.pinkBg:C.tealBg,color:p.platform==='ig'?C.pink:C.teal,border:p.status==='pendiente'?`1px dashed ${p.platform==='ig'?C.pink:C.teal}`:'none',opacity:p.status==='pendiente'?.75:1}}>
                  {p.title}
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PipelinePanel(){
  const [cards,setCards]=useState<PipelineCard[]>([])
  const [bf,setBf]=useState('all')
  const stages=[{id:'brief',label:'Brief enviado',color:C.blue},{id:'revision',label:'En revisión',color:C.amber},{id:'aprobado',label:'Aprobado',color:C.purple},{id:'publicado',label:'Publicado',color:C.teal}]
  useEffect(()=>{fetch('/api/pipeline').then(r=>r.json()).then(setCards)},[])
  const move=async(id:string,stage:string)=>{
    await fetch(`/api/pipeline/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({stage})})
    setCards(prev=>prev.map(c=>c.id===id?{...c,stage}:c))
  }
  const filtered=bf==='all'?cards:cards.filter(c=>c.brand.startsWith(bf))
  return(
    <div>
      <div style={{display:'flex',gap:8,marginBottom:14,flexWrap:'wrap'}}>
        {([['all','Todas',C.purple],['Nova','Nova Beauty',C.teal],['Flux','Flux Drinks',C.amber],['Sona','Sona Ropa',C.blue],['Kuro','Kuro Tech',C.coral]] as [string,string,string][]).map(([val,label,color])=>(
          <button key={val} onClick={()=>setBf(val)} style={{...btn,padding:'5px 12px',borderColor:bf===val?color:'#2e2f33',background:bf===val?color+'22':'#161719',color:bf===val?color:'#9a9ba3'}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:color}}/>{label}
          </button>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10}}>
        {stages.map((s,si)=>{
          const sc=filtered.filter(c=>c.stage===s.id)
          const next=stages[si+1]?.id
          const prev=stages[si-1]?.id
          return(
            <div key={s.id} style={{background:'#161719',border:'1px solid #2e2f33',borderRadius:10,padding:10}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
                <div style={{display:'flex',alignItems:'center',gap:6,fontSize:12,fontWeight:600,color:'#e8e9ec'}}>
                  <div style={{width:7,height:7,borderRadius:'50%',background:s.color}}/>{s.label}
                </div>
                <span style={badge('#26272b','#5a5b63')}>{sc.length}</span>
              </div>
              {sc.map(c=>(
                <div key={c.id} style={{background:'#1e1f22',border:'1px solid #2e2f33',borderRadius:8,padding:10,marginBottom:7}}>
                  <div style={{fontSize:12,fontWeight:500,color:'#e8e9ec',marginBottom:6}}>{c.title}</div>
                  <div style={{display:'flex',alignItems:'center',gap:6,flexWrap:'wrap'}}>
                    <span style={{fontSize:10,color:'#9a9ba3'}}>@{c.influencerHandle}</span>
                    <span style={badge(c.platform==='ig'?C.pinkBg:C.tealBg,c.platform==='ig'?C.pink:C.teal)}>{c.platform==='ig'?'IG':'TT'}</span>
                    <div style={{width:6,height:6,borderRadius:'50%',background:brandColors[c.brand]||C.purple}}/>
                    <span style={{fontSize:10,color:'#5a5b63',fontFamily:'DM Mono,monospace',marginLeft:'auto'}}>{c.dueDate?.slice(5).replace('-','/')}</span>
                  </div>
                  <div style={{display:'flex',gap:4,marginTop:8}}>
                    {prev&&<button onClick={()=>move(c.id,prev)} style={{...btn,padding:'3px 7px',fontSize:10,flex:1}}>← Atrás</button>}
                    {next&&<button onClick={()=>move(c.id,next)} style={{...btn,...btnPrimary,padding:'3px 7px',fontSize:10,flex:1}}>Avanzar →</button>}
                  </div>
                </div>
              ))}
              {sc.length===0&&<div style={{color:'#5a5b63',fontSize:12,textAlign:'center',padding:'16px 0'}}>Sin contenido</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function InfluencersPanel(){
  const [infs,setInfs]=useState<Influencer[]>([])
  const [search,setSearch]=useState('')
  const [sf,setSf]=useState('all')
  const [pf,setPf]=useState('all')
  useEffect(()=>{fetch('/api/influencers').then(r=>r.json()).then(setInfs)},[])
  const filtered=infs.filter(i=>(sf==='all'||i.status===sf)&&(pf==='all'||i.platforms.includes(pf))&&(!search||i.name.toLowerCase().includes(search.toLowerCase())||i.handle.toLowerCase().includes(search.toLowerCase())))
  return(
    <div>
      <div style={{display:'flex',gap:8,marginBottom:14}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por nombre o @handle..." style={{...inp,flex:1}}/>
        <select value={sf} onChange={e=>setSf(e.target.value)} style={sel}>
          <option value="all">Todos los estados</option>
          {['Activo','Negociando','Inactivo'].map(s=><option key={s}>{s}</option>)}
        </select>
        <select value={pf} onChange={e=>setPf(e.target.value)} style={sel}>
          <option value="all">Todas las plataformas</option>
          <option value="ig">Instagram</option>
          <option value="tt">TikTok</option>
        </select>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
        {filtered.map(inf=>(
          <div key={inf.id} style={card}>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
              <Av t={inf.avatar} c={inf.avatarColor} s={38}/>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:'#e8e9ec'}}>{inf.name}</div>
                <div style={{fontSize:11,color:'#5a5b63'}}>@{inf.handle}</div>
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginBottom:10}}>
              {([['Seguidores',inf.followers],['Eng. Rate',inf.engagementRate],['Tarifa/post',`$${inf.ratePerPost.toLocaleString()}`],['Marcas',inf.brands.join(', ')]] as [string,string][]).map(([l,v])=>(
                <div key={l} style={{background:'#1e1f22',borderRadius:7,padding:'7px 8px'}}>
                  <div style={{fontSize:13,fontWeight:600,color:'#e8e9ec',fontFamily:'DM Mono,monospace',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{v}</div>
                  <div style={{fontSize:10,color:'#5a5b63',marginTop:1}}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{display:'flex',gap:4}}>
                {inf.platforms.map(p=><span key={p} style={{fontSize:13}}>{p==='ig'?'📸':'🎵'}</span>)}
              </div>
              <div style={{marginLeft:'auto',color:C.amber,fontSize:12}}>{'★'.repeat(inf.rating)}{'☆'.repeat(5-inf.rating)}</div>
              <SBadge status={inf.status}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ContractsPanel(){
  const [contracts,setContracts]=useState<Contract[]>([])
  const [f,setF]=useState('all')
  const [bf,setBf]=useState('all')
  useEffect(()=>{fetch('/api/contracts').then(r=>r.json()).then(setContracts)},[])
  const updatePayment=async(id:string,paymentStatus:string)=>{
    await fetch(`/api/contracts/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentStatus})})
    setContracts(prev=>prev.map(c=>c.id===id?{...c,paymentStatus} as Contract:c))
  }
  const filtered=contracts.filter(c=>(f==='all'||c.contractStatus===f||c.paymentStatus===f)&&(bf==='all'||c.brand===bf))
  const th: React.CSSProperties={textAlign:'left',padding:'8px 12px',fontSize:10,fontWeight:600,color:'#5a5b63',textTransform:'uppercase',letterSpacing:'.05em',borderBottom:'1px solid #2e2f33',whiteSpace:'nowrap'}
  const td: React.CSSProperties={padding:'10px 12px',fontSize:12,borderBottom:'1px solid #2e2f33',verticalAlign:'middle'}
  return(
    <div>
      <div style={{display:'flex',gap:8,marginBottom:12}}>
        <select value={f} onChange={e=>setF(e.target.value)} style={sel}>
          <option value="all">Todos los estados</option>
          {['Firmado','Pendiente','Vencido','Pagado'].map(s=><option key={s}>{s}</option>)}
        </select>
        <select value={bf} onChange={e=>setBf(e.target.value)} style={sel}>
          <option value="all">Todas las marcas</option>
          {['Nova Beauty','Flux Drinks','Sona Ropa','Kuro Tech'].map(b=><option key={b}>{b}</option>)}
        </select>
        <div style={{marginLeft:'auto',fontSize:12,color:'#5a5b63',alignSelf:'center'}}>Total: ${filtered.reduce((s,c)=>s+c.amount,0).toLocaleString()}</div>
      </div>
      <div style={{...card,padding:0,overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead>
            <tr>{['Influencer','Marca','Monto','Plat.','Contrato','Pago','Posts',''].map(h=><th key={h} style={th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(c=>{
              const pct=c.postsTotal?Math.round((c.postsCompleted/c.postsTotal)*100):0
              return(
                <tr key={c.id}>
                  <td style={{...td,fontWeight:500,color:'#e8e9ec'}}>@{c.influencerHandle}</td>
                  <td style={td}>
                    <span style={{display:'flex',alignItems:'center',gap:5,color:'#9a9ba3'}}>
                      <div style={{width:6,height:6,borderRadius:'50%',background:brandColors[c.brand]||C.purple}}/>{c.brand}
                    </span>
                  </td>
                  <td style={{...td,fontFamily:'DM Mono,monospace',fontWeight:500,color:'#e8e9ec'}}>${c.amount.toLocaleString()}</td>
                  <td style={td}><span style={badge(c.platform==='ig'?C.pinkBg:C.tealBg,c.platform==='ig'?C.pink:C.teal)}>{c.platform==='ig'?'IG':'TT'}</span></td>
                  <td style={td}><SBadge status={c.contractStatus}/></td>
                  <td style={td}><SBadge status={c.paymentStatus}/></td>
                  <td style={td}>
                    <div style={{display:'flex',alignItems:'center',gap:6}}>
                      <div style={{width:60,height:4,background:'#26272b',borderRadius:2,overflow:'hidden'}}>
                        <div style={{width:`${pct}%`,height:'100%',background:C.purple,borderRadius:2}}/>
                      </div>
                      <span style={{fontSize:10,color:'#5a5b63',fontFamily:'DM Mono,monospace'}}>{c.postsCompleted}/{c.postsTotal}</span>
                    </div>
                  </td>
                  <td style={td}>
                    {c.paymentStatus!=='Pagado'&&(
                      <button onClick={()=>updatePayment(c.id,'Pagado')} style={{...btn,padding:'3px 8px',fontSize:10,color:C.teal,borderColor:C.tealBg}}>Marcar pagado</button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CommsPanel(){
  const [convs,setConvs]=useState<Conversation[]>([])
  const [active,setActive]=useState('')
  const [msg,setMsg]=useState('')
  const ref=useRef<HTMLDivElement>(null)
  useEffect(()=>{fetch('/api/conversations').then(r=>r.json()).then((d:Conversation[])=>{setConvs(d);if(d.length&&!active)setActive(d[0].id)})},[])
  useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight},[active,convs])
  const send=async()=>{
    if(!msg.trim()||!active)return
    const now=new Date()
    const time=`${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`
    await fetch(`/api/conversations/${active}/messages`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({dir:'out',text:msg,time})})
    setConvs(prev=>prev.map(c=>c.id===active?{...c,messages:[...c.messages,{id:Date.now().toString(),dir:'out',text:msg,time}]}:c))
    setMsg('')
  }
  const ac=convs.find(c=>c.id===active)
  return(
    <div style={{display:'grid',gridTemplateColumns:'220px 1fr',height:520,background:'#161719',border:'1px solid #2e2f33',borderRadius:10,overflow:'hidden'}}>
      <div style={{borderRight:'1px solid #2e2f33',overflowY:'auto'}}>
        {convs.map(c=>(
          <div key={c.id} onClick={()=>setActive(c.id)} style={{padding:'10px 12px',borderBottom:'1px solid #2e2f33',cursor:'pointer',background:c.id===active?'#26272b':'transparent',transition:'background .15s'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:2}}>
              <span style={{fontSize:12,fontWeight:500,color:'#e8e9ec'}}>@{c.handle}</span>
              {c.unread?<div style={{width:7,height:7,borderRadius:'50%',background:C.purple}}/>:<span style={{fontSize:10,color:'#5a5b63',fontFamily:'DM Mono,monospace'}}>{c.messages.slice(-1)[0]?.time}</span>}
            </div>
            <div style={{fontSize:11,color:'#5a5b63',overflow:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis'}}>{c.messages.slice(-1)[0]?.text}</div>
          </div>
        ))}
      </div>
      <div style={{display:'flex',flexDirection:'column'}}>
        {ac&&<>
          <div style={{padding:'12px 16px',borderBottom:'1px solid #2e2f33',display:'flex',alignItems:'center',gap:10}}>
            <Av t={ac.avatar} c={C.purple} s={30}/>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:'#e8e9ec'}}>@{ac.handle}</div>
              <div style={{fontSize:11,color:'#5a5b63'}}>{ac.brand} · {ac.meta}</div>
            </div>
          </div>
          <div ref={ref} style={{flex:1,overflowY:'auto',padding:'12px 16px',display:'flex',flexDirection:'column',gap:10}}>
            {ac.messages.map(m=>(
              <div key={m.id} style={{maxWidth:'75%',alignSelf:m.dir==='out'?'flex-end':'flex-start'}}>
                <div style={{padding:'8px 12px',borderRadius:10,fontSize:12,lineHeight:1.5,background:m.dir==='out'?C.purpleBg:'#1e1f22',color:m.dir==='out'?C.purple:'#9a9ba3',border:m.dir==='out'?`1px solid ${C.purpleDim}`:'none'}}>{m.text}</div>
                <div style={{fontSize:10,color:'#5a5b63',marginTop:3,textAlign:m.dir==='out'?'right':'left',fontFamily:'DM Mono,monospace'}}>{m.time}</div>
              </div>
            ))}
          </div>
          <div style={{padding:'10px 16px',borderTop:'1px solid #2e2f33',display:'flex',gap:8}}>
            <input value={msg} onChange={e=>setMsg(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Escribe un mensaje..." style={{flex:1,padding:'7px 12px',borderRadius:20}}/>
            <button onClick={send} style={{...btn,...btnPrimary,borderRadius:20,padding:'7px 14px'}}><Send size={13}/></button>
          </div>
        </>}
      </div>
    </div>
  )
}

const BRANDS=[{id:'all',name:'Todas las marcas',color:'#9b7ff4'},{id:'nova',name:'Nova Beauty',color:'#3ecf8e'},{id:'flux',name:'Flux Drinks',color:'#f5a623'},{id:'sona',name:'Sona Ropa',color:'#5ba4f5'},{id:'kuro',name:'Kuro Tech',color:'#f06b4f'}]
const NAV=[{id:'dashboard',label:'Dashboard',Icon:LayoutDashboard},{id:'todo',label:'To-do list',Icon:CheckSquare,badge:5},{id:'calendar',label:'Calendario',Icon:Calendar},{id:'pipeline',label:'Pipeline',Icon:GitBranch},{id:'influencers',label:'Influencers',Icon:Users},{id:'contracts',label:'Contratos',Icon:FileText},{id:'comms',label:'Comunicación',Icon:MessageCircle}]
const TITLES:Record<string,string>={dashboard:'Dashboard',todo:'To-do list',calendar:'Calendario de publicaciones',pipeline:'Pipeline de contenido',influencers:'Directorio de influencers',contracts:'Contratos y pagos',comms:'Comunicación'}

export default function App(){
  const [panel,setPanel]=useState('dashboard')
  const [ab,setAb]=useState('all')
  const renderPanel=()=>{
    switch(panel){
      case 'dashboard': return <Dashboard onNav={setPanel}/>
      case 'todo': return <TodoPanel/>
      case 'calendar': return <CalendarPanel/>
      case 'pipeline': return <PipelinePanel/>
      case 'influencers': return <InfluencersPanel/>
      case 'contracts': return <ContractsPanel/>
      case 'comms': return <CommsPanel/>
    }
  }
  return(
    <div style={{display:'flex',height:'100vh',overflow:'hidden',background:'#0e0f11'}}>
      <aside style={{width:220,minWidth:220,background:'#161719',borderRight:'1px solid #2e2f33',display:'flex',flexDirection:'column'}}>
        <div style={{padding:'18px 16px 12px',borderBottom:'1px solid #2e2f33'}}>
          <div style={{fontSize:15,fontWeight:600,color:'#e8e9ec',letterSpacing:'-.3px',display:'flex',alignItems:'center',gap:8}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:'#9b7ff4'}}/>Influenz
          </div>
        </div>
        <div style={{padding:'8px 8px 4px'}}>
          <div style={{fontSize:10,color:'#5a5b63',padding:'8px 8px 4px',fontWeight:600,letterSpacing:'.05em',textTransform:'uppercase'}}>Marcas</div>
          {BRANDS.map(b=>(
            <button key={b.id} onClick={()=>setAb(b.id)} style={{display:'flex',alignItems:'center',gap:8,width:'100%',padding:'6px 8px',borderRadius:6,border:'none',background:ab===b.id?b.color+'18':'none',color:ab===b.id?b.color:'#9a9ba3',cursor:'pointer',fontSize:12,fontFamily:'DM Sans,sans-serif',textAlign:'left',transition:'all .15s'}}>
              <div style={{width:7,height:7,borderRadius:'50%',background:b.color,flexShrink:0}}/>{b.name}
            </button>
          ))}
        </div>
        <nav style={{padding:'8px',flex:1}}>
          <div style={{fontSize:10,color:'#5a5b63',padding:'8px 8px 4px',fontWeight:600,letterSpacing:'.05em',textTransform:'uppercase'}}>Módulos</div>
          {NAV.map(({id,label,Icon,badge:b})=>(
            <button key={id} onClick={()=>setPanel(id)} style={{display:'flex',alignItems:'center',gap:9,width:'100%',padding:'7px 10px',borderRadius:6,border:'none',background:panel===id?'#26272b':'none',color:panel===id?'#e8e9ec':'#9a9ba3',cursor:'pointer',fontSize:12.5,fontFamily:'DM Sans,sans-serif',textAlign:'left',transition:'all .15s'}}>
              <Icon size={15} style={{flexShrink:0}}/>{label}
              {b&&<span style={{marginLeft:'auto',background:'#f06b4f',color:'#fff',fontSize:10,fontWeight:600,padding:'1px 6px',borderRadius:10,fontFamily:'DM Mono,monospace'}}>{b}</span>}
            </button>
          ))}
        </nav>
        <div style={{padding:'12px 16px',borderTop:'1px solid #2e2f33',display:'flex',alignItems:'center',gap:8}}>
          <Av t="AM" c={C.purple} s={28}/>
          <div>
            <div style={{fontSize:12,fontWeight:500,color:'#e8e9ec'}}>Ana Martínez</div>
            <div style={{fontSize:10,color:'#5a5b63'}}>Manager</div>
          </div>
        </div>
      </aside>
      <div style={{flex:1,overflow:'hidden',display:'flex',flexDirection:'column'}}>
        <div style={{padding:'16px 20px 12px',borderBottom:'1px solid #2e2f33',display:'flex',alignItems:'center',justifyContent:'space-between',flexShrink:0}}>
          <div style={{fontSize:16,fontWeight:600,letterSpacing:'-.3px'}}>{TITLES[panel]}</div>
          <div style={{display:'flex',gap:8}}>
            <button style={btn}><Bell size={14}/></button>
            <button style={{...btn,...btnPrimary}}><Plus size={14}/>Nuevo</button>
          </div>
        </div>
        <div style={{flex:1,overflowY:'auto',padding:'16px 20px'}}>
          {renderPanel()}
        </div>
      </div>
    </div>
  )
}
