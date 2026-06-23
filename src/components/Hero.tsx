import { useEffect, useRef, useState } from 'react'
import { Player } from '@remotion/player'
import { HeroBackground } from '../remotion/HeroBackground'
import HeroGlobe from './HeroGlobe'

const STATS = [
  { target: 4,   suffix: '+', label: 'Flagship Courses' },
  { target: 15,  suffix: '+', label: 'Industry Tools' },
  { target: 100, suffix: '%', label: 'Hands-on Learning' },
  { target: null, text: 'Live', suffix: ' ✦', label: 'Project Experience' },
]

function useCountUp(target: number, duration = 1800, active = false) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
    startRef.current = null

    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now
      const t = Math.min((now - startRef.current) / duration, 1)
      // cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * target))
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [active, target, duration])

  return count
}

function StatItem({ stat, active, delay }: { stat: typeof STATS[0], active: boolean, delay: number }) {
  const count = useCountUp(stat.target ?? 0, 1800, active && stat.target !== null)

  const display = stat.target !== null ? String(count) : (stat.text ?? '')

  return (
    <div
      className="stat will-anim"
      style={{ '--anim-delay': `${delay}s` } as React.CSSProperties}
    >
      <span className="stat-val">
        {display}<span>{stat.suffix}</span>
      </span>
      <span className="stat-label">{stat.label}</span>
    </div>
  )
}

export default function Hero({ introComplete }: { introComplete: boolean }) {
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)

  // Trigger stats count-up only after intro is done
  useEffect(() => {
    if (!introComplete) return
    const el = statsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true)
          el.querySelectorAll<HTMLElement>('.will-anim').forEach(n => n.classList.add('in-view'))
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [introComplete])

  return (
    <section className="hero" id="home">
      {/* Remotion animated background */}
      <Player
        component={HeroBackground}
        durationInFrames={300}
        compositionWidth={1920}
        compositionHeight={700}
        fps={30}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        loop
        autoPlay
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-content">
          {/* Title */}
          <h1>
            <span
              className={`hero-title-line${introComplete ? ' anim-fade-up' : ' hero-hidden'}`}
              style={{ animationDelay: '0.18s' }}
            >
              Build Real Skills.
            </span>
            <span
              className={`hero-title-line gradient-text${introComplete ? ' anim-fade-up' : ' hero-hidden'}`}
              style={{ animationDelay: '0.34s' }}
            >
              Land Real Jobs.
            </span>
          </h1>

          {/* Description */}
          <p
            className={introComplete ? 'anim-fade-up' : 'hero-hidden'}
            style={{ animationDelay: '0.52s' }}
          >
            Industry-focused IT training in Python, AI/ML, Data Engineering and Full Stack
            Development. Learn from practitioners, work on live projects.
          </p>

          {/* CTAs */}
          <div
            className={`hero-cta${introComplete ? ' anim-fade-up' : ' hero-hidden'}`}
            style={{ animationDelay: '0.68s' }}
          >
            <button
              className="btn btn-primary"
              onClick={e => {
                e.preventDefault()
                document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              Explore Courses
            </button>
            <button
              className="btn btn-ghost"
              onClick={e => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Contact Us
            </button>
          </div>

          {/* Stats — count up on scroll into view */}
          <div className="hero-stats" ref={statsRef}>
            {STATS.map((s, i) => (
              <StatItem
                key={i}
                stat={s}
                active={statsVisible}
                delay={0.1 * i}
              />
            ))}
          </div>
        </div>

        {/* Animated globe in the empty space on the right */}
        <HeroGlobe visible={introComplete} />
      </div>
    </section>
  )
}
