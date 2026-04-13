'use client'
import { useState } from 'react'
interface Props { onNext:(g:string)=>void; gradient:string }
const PROMPTS=['A warm drink ☕','Someone kind','Good sleep 😴','Sunshine 🌤','Music 🎵','My health','A quiet moment','A friend']

export default function GratitudeStep({onNext,gradient}:Props){
  const [text,setText]=useState('')
  return (
    <div style={{display:'flex',flexDirection:'column',gap:18}}>
      <div><span style={{fontSize:36,display:'block',marginBottom:10}}>🌱</span>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:22,color:'#2D1F0E',marginBottom:6}}>What are you grateful for today?</h2>
        <p style={{fontSize:13,color:'#8C7B6A',lineHeight:1.7}}>Even the smallest thing counts — a warm drink, a kind word, the light outside.</p>
      </div>
      <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
        {PROMPTS.map(p=>(
          <button key={p} onClick={()=>setText(t=>t?`${t}, ${p}`:`${p}`)} style={{padding:'5px 12px',borderRadius:20,fontSize:11,fontWeight:600,border:'1.5px solid #B0EDD8',background:'white',color:'#1A7A56',cursor:'pointer'}}>{p}</button>
        ))}
      </div>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="I'm grateful for…" rows={4} style={{width:'100%',borderRadius:12,padding:'12px 14px',fontSize:13,border:'1.5px solid #B0EDD8',background:'#EDFAF5',color:'#1A5C3E',fontFamily:'inherit',resize:'none',outline:'none',lineHeight:1.7}}/>
      <button onClick={()=>onNext(text)} disabled={!text.trim()} style={{padding:'14px',borderRadius:16,background:gradient,color:'white',border:'none',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit',opacity:!text.trim()?0.4:1}}>Next →</button>
    </div>
  )
}
