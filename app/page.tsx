import SignupForm from '@/components/SignupForm'

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{ background: 'linear-gradient(160deg, #FFF8F0 0%, #FFF1E6 50%, #FFF8F5 100%)' }}>
      <div className="w-full max-w-md fade-up">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl pulse-glow"
            style={{ background: 'radial-gradient(circle at 38% 38%, #FFD97D, #F5A623 60%, #E8821A)', boxShadow: '0 0 0 16px rgba(245,166,35,.12), 0 0 0 32px rgba(245,166,35,.06)' }}>
            ☀️
          </div>
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, textAlign: 'center', color: '#2D1F0E', marginBottom: 12, lineHeight: 1.2 }}>
          Your daily moment<br />of brightness
        </h1>
        <p style={{ textAlign: 'center', fontSize: 15, color: '#8C7B6A', marginBottom: 40, lineHeight: 1.7 }}>
          A gentle 5-minute check-in to help you breathe, reflect, and start each day with gratitude and intention.
        </p>
        <div className="rounded-3xl p-8 mb-8" style={{ background: 'rgba(255,255,255,.85)', border: '1.5px solid #EDE0D0' }}>
          <SignupForm />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, textAlign: 'center' }}>
          {[['💨','Breathe'],['🌤','Reflect'],['🌱','Gratitude'],['🌟','Intention']].map(([e,l]) => (
            <div key={l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 22 }}>{e}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#8C7B6A' }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
