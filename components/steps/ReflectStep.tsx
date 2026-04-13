'use client'
import { useState } from 'react'
interface Props { onNext:(mood:string,text:string)=>void; gradient:string }
const MOODS=[{e:'😔',l:'Low',bg:'#FFF0F0',tc:'#C0392B',bc:'#FFCCCC'},{e:'😐',l:'Okay',bg:'#FFF7EC',tc:'#C17A00',bc:'#FFE5B0'},{e:'🙂',l:'Good',bg:'#EDFAF5',tc:'#1A7A56',bc:'#B0EDD8'},{e:'😊',l:'Great',bg:'#EBF5FF',tc:'#155BA0',bc:'#B0D4F5'},{e:'✨',l:'Alive',bg:'#F5F3FF',tc:'#6D28D9',bc:'#D5CCFF'},{e:'💖',l:'Joyful',bg:'#FFF5FA',tc:'#A83265',bc:'#FFB8DC'}]

export default function ReflectStep({onNext,gradient}:Props){
  const [mood,setMood]=useState('')
  const [text,setText]=useState('')
  return (
    <div style={{display:'flex',flexDirection:'column',gap:18}}>
      <div><span style={{fontSize:36,display:'block',marginBottom:10}}>🌤</span>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:22,color:'#2D1F0E',marginBottom:6}}>How are you feeling right now?</h2>
        <p style={{fontSize:13,color:'#8C7B6A',lineHeight:1.7}}>No judgement — just notice. Whatever is here is welcome.</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8}}>
        {MOODS.map(m=>(
          <button key={m.l} onClick={()=>setMood(m.l)} style={{borderRadius:12,padding:'10px 4px',textAlign:'center',fontSize:11,fontWeight:600,cursor:'pointer',background:m.bg,border:mood===m.l?`2px solid ${m.tc}`:`1.5px solid ${m.bc}`,color:m.tc,transform:mood===m.l?'scale(1.04)':'scale(1)',transition:'all .2s'}}>
            <div style={{fontSize:22,marginBottom:4}}>{m.e}</div>{m.l}
          </button>
        ))}
      </div>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Or describe it in your own words…" rows={3} style={{width:'100%',borderRadius:12,padding:'12px 14px',fontSize:13,border:'1.5px solid #EDE0D0',background:'#FFFDF9',color:'#2D1F0E',fontFamily:'inherit',resize:'none',outline:'none',lineHeight:1.6}}/>
      <button onClick={()=>onNext(mood,text)} disabled={!mood&&!text.trim()} style={{padding:'14px',borderRadius:16,background:gradient,color:'white',border:'none',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit',opacity:(!mood&&!text.trim())?0.4:1}}>Next →</button>
    </div>
  )
}
