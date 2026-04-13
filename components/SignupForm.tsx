'use client'
import { useState } from 'react'

export default function SignupForm() {
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [status,setStatus]=useState<'idle'|'loading'|'success'|'error'>('idle')
  const [message,setMessage]=useState('')

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault(); setStatus('loading')
    try {
      const res=await fetch('/api/signup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email})})
      const data=await res.json()
      if(!res.ok) throw new Error(data.error||'Something went wrong')
      setStatus('success'); setMessage(data.message)
    } catch(err:unknown){ setStatus('error'); setMessage(err instanceof Error?err.message:'Error') }
  }

  if(status==='success') return (
    <div style={{textAlign:'center',padding:'16px 0'}}>
      <div style={{fontSize:48,marginBottom:16}}>🌻</div>
      <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:22,color:'#2D1F0E',marginBottom:8}}>You&apos;re all set!</h2>
      <p style={{fontSize:13,color:'#8C7B6A',lineHeight:1.7,marginBottom:12}}>{message||"Check your inbox — your first check-in is on its way."}</p>
      <p style={{fontSize:11,color:'#B0A090'}}>Using Mailpit? Open <a href="http://localhost:8025" target="_blank" rel="noreferrer" style={{color:'#F5A623'}}>localhost:8025</a></p>
    </div>
  )

  const inp:React.CSSProperties={width:'100%',borderRadius:12,padding:'12px 16px',fontSize:14,outline:'none',border:'1.5px solid #EDE0D0',background:'#FFFDF9',color:'#2D1F0E',fontFamily:'inherit',marginBottom:16}
  return (
    <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:0}}>
      <label style={{fontSize:11,fontWeight:600,color:'#8C7B6A',marginBottom:6,display:'block'}}>Your first name</label>
      <input style={inp} value={name} onChange={e=>setName(e.target.value)} placeholder="Mani" required onFocus={e=>(e.target.style.border='1.5px solid #F5A623')} onBlur={e=>(e.target.style.border='1.5px solid #EDE0D0')}/>
      <label style={{fontSize:11,fontWeight:600,color:'#8C7B6A',marginBottom:6,display:'block'}}>Email address</label>
      <input type="email" style={{...inp,marginBottom:24}} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required onFocus={e=>(e.target.style.border='1.5px solid #F5A623')} onBlur={e=>(e.target.style.border='1.5px solid #EDE0D0')}/>
      {status==='error'&&<p style={{fontSize:12,color:'#C0392B',marginBottom:12,borderRadius:10,background:'#FFF0F0',padding:'10px 14px'}}>{message}</p>}
      <button type="submit" disabled={status==='loading'} style={{padding:'14px 20px',borderRadius:20,background:'linear-gradient(135deg,#F5A623,#FF8C69)',color:'white',border:'none',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit',opacity:status==='loading'?0.6:1}}>
        {status==='loading'?'Signing you up…':'Begin my daily check-in →'}
      </button>
      <p style={{textAlign:'center',fontSize:11,color:'#B0A090',marginTop:12}}>Free forever · No spam · Unsubscribe anytime</p>
    </form>
  )
}
