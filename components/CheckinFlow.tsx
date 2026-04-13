'use client'
import { useState } from 'react'
import BreatheStep   from './steps/BreatheStep'
import ReflectStep   from './steps/ReflectStep'
import GratitudeStep from './steps/GratitudeStep'
import IntentionStep from './steps/IntentionStep'

interface Props { token:string; name:string }
export type CheckinData = { mood:string; feeling_text:string; gratitude:string; intention:string }
const STEPS=['breathe','reflect','gratitude','intention','complete'] as const
type Step=(typeof STEPS)[number]

const stepColors={
  breathe:  {active:'#60AEFF',grad:'linear-gradient(135deg,#60AEFF,#A78BFA)'},
  reflect:  {active:'#F5A623',grad:'linear-gradient(135deg,#F5A623,#FF8C69)'},
  gratitude:{active:'#52C9A0',grad:'linear-gradient(135deg,#52C9A0,#34B38A)'},
  intention:{active:'#A78BFA',grad:'linear-gradient(135deg,#A78BFA,#EC4899)'},
  complete: {active:'#F5A623',grad:'linear-gradient(135deg,#FFD97D,#FF8C69)'},
}

export default function CheckinFlow({token,name}:Props){
  const [step,setStep]=useState<Step>('breathe')
  const [data,setData]=useState<CheckinData>({mood:'',feeling_text:'',gratitude:'',intention:''})
  const [submitting,setSubmitting]=useState(false)
  const stepIndex=STEPS.indexOf(step)
  const colors=stepColors[step]

  function next(){ setStep(STEPS[stepIndex+1]) }
  async function handleComplete(intention:string){
    const final={...data,intention}; setData(final); setSubmitting(true)
    try{ await fetch('/api/checkin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,...final})}) }catch{}
    setSubmitting(false); setStep('complete')
  }

  return (
    <div className="fade-up">
      {step!=='complete'&&(
        <div style={{marginBottom:24}}>
          <div style={{display:'flex',gap:6,justifyContent:'center',marginBottom:8}}>
            {(['breathe','reflect','gratitude','intention'] as const).map((s,i)=>(
              <div key={s} style={{height:6,borderRadius:3,transition:'all .5s',width:step===s?28:8,background:i<=stepIndex?colors.active:'#E8E0D5'}}/>
            ))}
          </div>
          <p style={{textAlign:'center',fontSize:11,fontWeight:600,color:'#B0A090'}}>Step {stepIndex+1} of 4</p>
        </div>
      )}
      <div style={{background:'rgba(255,255,255,.9)',borderRadius:24,border:'1.5px solid #EDE9E0',padding:32}}>
        {step==='breathe'   && <BreatheStep   onNext={next} gradient={colors.grad}/>}
        {step==='reflect'   && <ReflectStep   onNext={(m,t)=>{setData(d=>({...d,mood:m,feeling_text:t}));next()}} gradient={colors.grad}/>}
        {step==='gratitude' && <GratitudeStep onNext={g=>{setData(d=>({...d,gratitude:g}));next()}} gradient={colors.grad}/>}
        {step==='intention' && <IntentionStep onComplete={handleComplete} submitting={submitting} gradient={colors.grad}/>}
        {step==='complete'  && <CompleteScreen name={name} data={data} token={token}/>}
      </div>
    </div>
  )
}

function CompleteScreen({name,data,token}:{name:string;data:CheckinData;token:string}){
  return (
    <div style={{textAlign:'center'}} className="fade-up">
      <div className="pulse-glow" style={{width:96,height:96,borderRadius:'50%',background:'linear-gradient(135deg,#FFD97D,#FF8C69)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:44,margin:'0 auto 20px',boxShadow:'0 0 0 16px rgba(255,166,69,.1)'}}>🌻</div>
      <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:28,color:'#2D1F0E',marginBottom:8}}>Beautiful, {name}.</h2>
      <p style={{fontSize:15,color:'#8C7B6A',lineHeight:1.7,marginBottom:24}}>You&apos;ve taken five minutes for yourself today. That matters.</p>
      <div style={{textAlign:'left',background:'#FEFDF9',borderRadius:16,border:'1.5px solid #EDE0D0',padding:20,marginBottom:20}}>
        <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:15,color:'#2D1F0E',marginBottom:16}}>Today&apos;s check-in</h3>
        {[['🌤','Feeling',data.mood+(data.feeling_text?` — ${data.feeling_text}`:'')],
          ['🌱','Grateful for',data.gratitude],
          ['🌟','Intention',data.intention]].filter(([,,v])=>v).map(([icon,label,value])=>(
          <div key={label as string} style={{display:'flex',gap:12,alignItems:'flex-start',padding:'8px 0',borderBottom:'1px solid #F0EDE8'}}>
            <span style={{fontSize:18}}>{icon}</span>
            <div>
              <div style={{fontSize:10,fontWeight:600,color:'#B0A090',marginBottom:2,textTransform:'uppercase',letterSpacing:'0.08em'}}>{label as string}</div>
              <div style={{fontSize:14,color:'#5C5752',lineHeight:1.5}}>{value as string}</div>
            </div>
          </div>
        ))}
      </div>
      <a href={`/journal/${token}`}
        style={{display:'block',padding:'14px 20px',borderRadius:20,background:'linear-gradient(135deg,#F5A623,#FF8C69)',color:'white',textDecoration:'none',fontWeight:600,fontSize:15,fontFamily:'inherit',marginBottom:12}}>
        View all my entries →
      </a>
      <p style={{fontSize:13,color:'#B0A090'}}>See you again tomorrow. ☀️</p>
    </div>
  )
}
