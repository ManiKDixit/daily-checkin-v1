'use client'
import { useState } from 'react'
interface Props { onComplete:(i:string)=>void; submitting:boolean; gradient:string }
const EXAMPLES=['Take a short walk at lunchtime','Say something kind to someone','Step away from screens for an hour','Call a friend or family member','Do one thing I\'ve been putting off','Eat something nourishing']

export default function IntentionStep({onComplete,submitting,gradient}:Props){
  const [text,setText]=useState('')
  return (
    <div style={{display:'flex',flexDirection:'column',gap:18}}>
      <div><span style={{fontSize:36,display:'block',marginBottom:10}}>🌟</span>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:22,color:'#2D1F0E',marginBottom:6}}>What&apos;s your intention for today?</h2>
        <p style={{fontSize:13,color:'#8C7B6A',lineHeight:1.7}}>One small, kind thing you&apos;d like to do — for yourself or for someone else.</p>
      </div>
      {text&&<div style={{background:'#F5F3FF',border:'1.5px solid #D5CCFF',borderRadius:16,padding:'14px 16px'}} className="fade-up">
        <div style={{fontSize:10,fontWeight:600,color:'#A78BFA',letterSpacing:'.08em',textTransform:'uppercase',marginBottom:4}}>Today I will…</div>
        <p style={{fontFamily:"'DM Serif Display',serif",fontStyle:'italic',fontSize:15,color:'#2D1F4E'}}>"{text}"</p>
      </div>}
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Today I will…" rows={3} style={{width:'100%',borderRadius:12,padding:'12px 14px',fontSize:13,border:'1.5px solid #D5CCFF',background:'#FEFDF9',color:'#2D1F0E',fontFamily:'inherit',resize:'none',outline:'none',lineHeight:1.7}}/>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        {EXAMPLES.map(ex=>(<button key={ex} onClick={()=>setText(ex)} style={{textAlign:'left',fontSize:12,padding:'8px 12px',borderRadius:10,border:'1px solid #E5E0FF',background:'#F5F3FF',color:'#6D4FC7',cursor:'pointer',fontFamily:'inherit'}}>
          {ex}
        </button>))}
      </div>
      <button onClick={()=>onComplete(text)} disabled={!text.trim()||submitting} style={{padding:'14px',borderRadius:16,background:gradient,color:'white',border:'none',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit',opacity:(!text.trim()||submitting)?0.4:1}}>
        {submitting?'Saving…':'Complete my check-in ✓'}
      </button>
    </div>
  )
}
