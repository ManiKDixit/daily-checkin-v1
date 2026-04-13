import { notFound } from 'next/navigation'
import { supabaseAdmin } from '@/lib/supabase'

interface Props { params: { token: string } }
interface Entry { id:string; mood:string; feeling_text:string; gratitude:string; intention:string; completed_at:string }

function fmt(iso:string){ return new Date(iso).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}) }
function fmtTime(iso:string){ return new Date(iso).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}) }

export default async function JournalPage({ params }: Props) {
  const { token } = params
  const { data: subscriber, error: subError } = await supabaseAdmin
    .from('subscribers').select('id,name').eq('token',token).single()
  if (subError || !subscriber) notFound()

  const { data: entries } = await supabaseAdmin
    .from('checkins').select('id,mood,feeling_text,gratitude,intention,completed_at')
    .eq('subscriber_id',subscriber.id).order('completed_at',{ascending:false})

  const checkins: Entry[] = entries || []

  const pastelBg = (i:number) => {
    const bgs = [
      'linear-gradient(135deg,#FFF8EC,#FFF1E6)',
      'linear-gradient(135deg,#EBF5FF,#F5F3FF)',
      'linear-gradient(135deg,#EDFAF5,#F0FAF5)',
      'linear-gradient(135deg,#F5F3FF,#FFF0F8)',
    ]
    return bgs[i % bgs.length]
  }

  return (
    <main style={{ minHeight:'100vh', background:'linear-gradient(160deg,#FFF8F0,#FFF1E6,#FFF8F5)', padding:'40px 16px 80px' }}>
      <div style={{ maxWidth:640, margin:'0 auto' }}>

        {/* Header */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:40 }}>
          <div style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:64, height:64, borderRadius:'50%', background:'radial-gradient(circle at 38% 38%,#FFD97D,#F5A623 60%,#E8821A)', fontSize:28, marginBottom:16, boxShadow:'0 0 0 12px rgba(245,166,35,.12)' }}>☀️</div>
          <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:32, color:'#2D1F0E', marginBottom:6 }}>
            {subscriber.name}&apos;s Journal
          </h1>
          <p style={{ fontSize:14, color:'#8C7B6A' }}>
            {checkins.length} {checkins.length===1?'entry':'entries'} · your morning moments
          </p>
        </div>

        {checkins.length===0 ? (
          <div style={{ background:'rgba(255,255,255,.9)', borderRadius:24, border:'1.5px solid #EDE0D0', padding:'48px 32px', textAlign:'center' }} className="fade-up">
            <div style={{ fontSize:48, marginBottom:16 }}>📖</div>
            <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:22, color:'#2D1F0E', marginBottom:8 }}>Your journal awaits</h2>
            <p style={{ fontSize:14, color:'#8C7B6A', lineHeight:1.7, marginBottom:24 }}>Complete your first check-in and it will appear here.</p>
            <a href={`/checkin/${token}`} style={{ display:'inline-block', padding:'13px 28px', borderRadius:20, background:'linear-gradient(135deg,#F5A623,#FF8C69)', color:'white', textDecoration:'none', fontWeight:600, fontSize:15 }}>
              Begin today&apos;s check-in →
            </a>
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            {checkins.map((entry,idx)=>(
              <div key={entry.id} className="fade-up" style={{ background:pastelBg(idx), borderRadius:24, border:'1.5px solid #EDE9E0', padding:'28px 28px 24px', position:'relative', overflow:'hidden' }}>

                {/* Entry number watermark */}
                <div style={{ position:'absolute', top:16, right:20, fontFamily:"'DM Serif Display',serif", fontSize:48, color:'rgba(0,0,0,.04)', lineHeight:1, userSelect:'none', pointerEvents:'none' }}>
                  {String(checkins.length-idx).padStart(2,'0')}
                </div>

                {/* Date */}
                <div style={{ marginBottom:16 }}>
                  <div style={{ fontSize:10, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:'#B0A090', marginBottom:4 }}>
                    Entry {checkins.length-idx}
                  </div>
                  <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:18, color:'#2D1F0E', marginBottom:2 }}>
                    {fmt(entry.completed_at)}
                  </h2>
                  <p style={{ fontSize:11, color:'#B0A090', fontStyle:'italic' }}>Written at {fmtTime(entry.completed_at)}</p>
                </div>

                {/* Entries */}
                <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                  {[
                    {icon:'🌤', label:'Feeling', value:entry.mood+(entry.feeling_text?` — ${entry.feeling_text}`:'')},
                    {icon:'🌱', label:'Grateful for', value:entry.gratitude},
                    {icon:'🌟', label:"Today's intention", value:entry.intention},
                  ].filter(e=>e.value?.trim()).map(({icon,label,value})=>(
                    <div key={label} style={{ borderBottom:'1px solid rgba(0,0,0,.06)', padding:'10px 0', display:'flex', gap:12, alignItems:'flex-start' }}>
                      <span style={{ fontSize:18, flexShrink:0 }}>{icon}</span>
                      <div>
                        <div style={{ fontSize:10, fontWeight:600, color:'#B0A090', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:2 }}>{label}</div>
                        <div style={{ fontSize:14, color:'#2D1F0E', lineHeight:1.55 }}>{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* CTA */}
            <div style={{ textAlign:'center', paddingTop:8 }}>
              <a href={`/checkin/${token}`} style={{ display:'inline-block', padding:'13px 28px', borderRadius:20, background:'linear-gradient(135deg,#F5A623,#FF8C69)', color:'white', textDecoration:'none', fontWeight:600, fontSize:15 }}>
                Write today&apos;s entry →
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
