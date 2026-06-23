import { useEffect, useRef, useState } from 'react'

function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible] as const
}

const CARDS = [
  { icon: '🎯', title: 'Industry-Aligned Curriculum', text: 'Every module is built around current job descriptions and real hiring patterns from top tech companies and MNCs.' },
  { icon: '🛠️', title: 'Hands-On Projects', text: 'No toy examples. You build capstone projects that mirror actual work — deployable, portfolio-worthy, and interview-worthy.' },
  { icon: '👨‍💻', title: 'Practitioner Instructors', text: 'Learn from engineers and data practitioners with 5–10+ years of industry experience, not just academic faculty.' },
  { icon: '🤝', title: 'Placement Support', text: 'Resume review, mock interviews, LinkedIn profile optimisation, and referrals to our hiring network.' },
]
export default function WhyUs() {
  const [headerRef, headerVisible] = useScrollReveal()
  const [gridRef, gridVisible] = useScrollReveal(0.08)

  return (
    <section id="why">
      <div className="container">
        <div ref={headerRef as React.RefObject<HTMLDivElement>}>
          <span className={`section-tag will-anim${headerVisible ? ' in-view' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Why JobsNSkills
          </span>
          <h2 className={`section-title will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.1s' } as React.CSSProperties}>
            Learning That Actually<br/>Gets You Hired
          </h2>
          <p className={`section-sub will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.18s' } as React.CSSProperties}>
            We focus on the gap between what colleges teach and what companies need.
          </p>
        </div>

        <div
          className="why-grid"
          ref={gridRef as React.RefObject<HTMLDivElement>}
        >
          {CARDS.map((card, i) => (
            <div
              key={i}
              className={`why-card will-anim-scale${gridVisible ? ' in-view' : ''}`}
              style={{ '--anim-delay': `${i * 0.08}s` } as React.CSSProperties}
            >
              <div className="why-icon">{card.icon}</div>
              <div className="why-title">{card.title}</div>
              <div className="why-text">{card.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import React from 'react'
