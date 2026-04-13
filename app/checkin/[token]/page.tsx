import { notFound } from 'next/navigation'
import { supabaseAdmin } from '@/lib/supabase'
import CheckinFlow from '@/components/CheckinFlow'
interface Props { params: { token: string } }

export default async function CheckinPage({ params }: Props) {
  const { token } = params
  const { data: subscriber, error } = await supabaseAdmin
    .from('subscribers').select('id,name,email').eq('token',token).eq('subscribed',true).single()
  if (error || !subscriber) notFound()
  return (
    <main className="min-h-screen flex items-start justify-center px-4 py-12"
      style={{ background: 'linear-gradient(160deg,#F0F7FF 0%,#F5F3FF 50%,#FFF0F8 100%)' }}>
      <div className="w-full max-w-lg">
        <div style={{ textAlign:'center', marginBottom:32 }} className="fade-up">
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 16px', borderRadius:20, fontSize:12, fontWeight:600, background:'rgba(255,255,255,.8)', color:'#8C7B6A', border:'1px solid #EDE0D0', marginBottom:16 }}>
            ☀️ Action for Happiness · Daily Check-In
          </div>
          <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:28, color:'#1A1714', marginBottom:8 }}>Good morning, {subscriber.name} 👋</h1>
          <p style={{ fontSize:14, color:'#8C7B6A' }}>Take five quiet minutes for yourself.</p>
        </div>
        <CheckinFlow token={token} name={subscriber.name} />
      </div>
    </main>
  )
}
