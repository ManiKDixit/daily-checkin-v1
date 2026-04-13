export default function NotFound(){
  return (
    <main style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:16,background:'linear-gradient(160deg,#FFF8F0,#FFF1E6)'}}>
      <div style={{textAlign:'center',maxWidth:360}}>
        <div style={{fontSize:56,marginBottom:20}}>🔦</div>
        <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:28,color:'#2D1F0E',marginBottom:12}}>This link has expired</h1>
        <p style={{fontSize:14,color:'#8C7B6A',lineHeight:1.7,marginBottom:28}}>Check your latest email for a fresh link.</p>
        <a href="/" style={{display:'inline-block',padding:'13px 28px',borderRadius:20,background:'linear-gradient(135deg,#F5A623,#FF8C69)',color:'white',textDecoration:'none',fontWeight:600,fontSize:15}}>Back to home</a>
      </div>
    </main>
  )
}
