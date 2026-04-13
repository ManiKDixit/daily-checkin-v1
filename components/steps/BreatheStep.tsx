'use client'
import { useState, useEffect } from 'react'
interface Props { onNext:()=>void; gradient:string }
const TOTAL=3

export default function BreatheStep({onNext,gradient}:Props){
  const [phase,setPhase]=useState<'in'|'hold'|'out'>('in')
  const [count,setCount]=useState(0)
  const [ready,setReady]=useState(false)
  const label={in:'Breathe in…',hold:'Hold…',out:'Breathe out…'}
  const dur={in:4000,hold:1500,out:4000}

  useEffect(()=>{
    if(ready) return
    const cycle=()=>{
      setPhase('in')
      const t1=setTimeout(()=>{
        setPhase('hold')
        const t2=setTimeout(()=>{
          setPhase('out')
          const t3=setTimeout(()=>{setCount(c=>{const n=c+1;if(n>=TOTAL)setReady(true);return n})},dur.out)
          return ()=>clearTimeout(t3)
        },dur.hold)
        return ()=>clearTimeout(t2)
      },dur.in)
      return ()=>clearTimeout(t1)
    }
    const id=setInterval(cycle,dur.in+dur.hold+dur.out+500)
    cycle(); return ()=>clearInterval(id)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[ready])

  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',gap:20}}>
      <div>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:24,color:'#1E3A5F',marginBottom:8}}>Take a moment to arrive</h2>
        <p style={{fontSize:13,color:'#5B7FA6',lineHeight:1.7}}>Follow the circle. Breathe in as it grows, out as it rests.</p>
      </div>
      <div className="breathe-ring" style={{width:140,height:140,borderRadius:'50%',background:'radial-gradient(circle at 38% 38%,#93C5FD,#60AEFF 50%,#3B82F6)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 0 0 16px rgba(96,174,255,.12),0 0 0 32px rgba(96,174,255,.06)'}}>
        <span style={{color:'white',fontWeight:600,fontSize:12}}>{label[phase]}</span>
      </div>
      <div style={{display:'flex',gap:8}}>
        {Array.from({length:TOTAL}).map((_,i)=>(
          <div key={i} style={{width:i<count?20:10,height:10,borderRadius:5,background:i<count?'#60AEFF':'#E8E0D5',transition:'all .4s'}}/>
        ))}
      </div>
      <p style={{fontSize:11,fontWeight:600,color:'#8BB5D4'}}>{ready?'Well done ✓':`${TOTAL-count} breath${TOTAL-count!==1?'s':''} remaining`}</p>
      <button onClick={onNext} style={{width:'100%',padding:'14px 20px',borderRadius:16,background:gradient,color:'white',border:'none',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit'}}>
        {ready?"I'm ready →":'Skip ahead →'}
      </button>
    </div>
  )
}
