import { useCallback, useEffect, useRef, useState } from 'react'

type Phase = 'waiting' | 'entering' | 'holding' | 'flying' | 'done'

export default function IntroAnimation({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('waiting')
  const [flyTransform, setFlyTransform] = useState('')
  const logoRef = useRef<HTMLDivElement>(null)

  const computeFly = useCallback(() => {
    const navEl = document.getElementById('nav-logo-anchor')
    const introEl = logoRef.current
    if (!navEl || !introEl) return ''
    const n = navEl.getBoundingClientRect()
    const l = introEl.getBoundingClientRect()
    const tx = n.left + n.width / 2 - (l.left + l.width / 2)
    const ty = n.top + n.height / 2 - (l.top + l.height / 2)
    const s = n.height / l.height
    return `translate(${tx}px, ${ty}px) scale(${s})`
  }, [])

  useEffect(() => {
    // Double rAF so browser has painted the initial invisible state before we animate in
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => setPhase('entering')),
    )
    const t1 = setTimeout(() => setPhase('holding'), 950)
    const t2 = setTimeout(() => {
      setFlyTransform(computeFly())
      setPhase('flying')
    }, 1850)
    const t3 = setTimeout(() => { setPhase('done'); onDone() }, 2700)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3)
    }
  }, [computeFly, onDone])

  if (phase === 'done') return null

  const isFlying = phase === 'flying'
  const isIn = phase !== 'waiting'

  return (
    <div className={`intro-overlay${isFlying ? ' intro-flying' : ''}`}>
      {/* Pulsing glow orb behind the logo */}
      {!isFlying && <div className="intro-glow-orb" />}

      <div
        ref={logoRef}
        className="intro-logo"
        style={{
          opacity: isIn ? 1 : 0,
          transform: isFlying
            ? flyTransform
            : isIn
              ? 'none'
              : 'translateY(28px) scale(0.88)',
          transition: isFlying
            ? 'transform 0.65s cubic-bezier(0.4,0,0.2,1)'
            : isIn
              ? 'opacity 0.85s cubic-bezier(0.16,1,0.3,1), transform 0.85s cubic-bezier(0.16,1,0.3,1)'
              : 'none',
          transformOrigin: 'center',
        }}
      >
        <IntroLogoIcon />
        <span className="intro-logo-text flashy-underline">
          Jobs <span className="gradient-text funky-letter">N</span> Skills
        </span>
      </div>
    </div>
  )
}

function IntroLogoIcon() {
  return (
    <svg className="intro-logo-icon" viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" rx="14" fill="url(#ilg)"/>
      <path d="M10 16h12v-6H10v6zM18 10v18a4 4 0 01-4 4h-8v-6h4a2 2 0 002-2V10h6z" fill="white"/>
      <path d="M26 10h16v8H34v2h8a5 5 0 015 5v4a5 5 0 01-5 5H26v-8h13v-2h-7a5 5 0 01-5-5v-4a5 5 0 015-5z" fill="white"/>
      <defs>
        <linearGradient id="ilg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1"/>
          <stop offset="100%" stopColor="#a78bfa"/>
        </linearGradient>
      </defs>
    </svg>
  )
}
