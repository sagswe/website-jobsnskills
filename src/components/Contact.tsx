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

export default function Contact() {
  const [headerRef, headerVisible] = useScrollReveal()
  const [ctaRef, ctaVisible] = useScrollReveal(0.05)
    return (
    <section id="contact">
      <div className="container">
        <span className={`section-tag will-anim${headerVisible ? ' in-view' : ''}`}
          ref={headerRef as React.RefObject<HTMLSpanElement>}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
          </svg>
          Get In Touch
        </span>
        <h2 className={`section-title will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.1s' } as React.CSSProperties}>
          Start Your Learning Journey
        </h2>
        <p className={`section-sub will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.18s' } as React.CSSProperties}>
          Visit us in Kakinada or drop us a message — our team will get back to you within 24 hours.
        </p>

        <div className="contact-grid">
          {/* Info */}
          <div>
            <div className="contact-info">
              {[
                { icon: '📍', label: 'Address', val: <>68-10-14/7, Near Ideal Engineering College,<br/>Vidyuth Nagar, Kakinada — 533003,<br/>Andhra Pradesh, India</> },
                { icon: '📧', label: 'Email', val: <a href="mailto:contact.jobsnskills@gmail.com" style={{ color: 'var(--accent)' }}>contact.jobsnskills@gmail.com</a> },
                { icon: '📞', label: 'Phone', val: <a href="tel:+918143688049" style={{ color: 'var(--accent)' }}>+91 81436 88049</a> },
                { icon: '⏰', label: 'Working Hours', val: <>Monday – Saturday: 9 AM – 7 PM<br/>Sunday: 10 AM – 2 PM</> },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`contact-item will-anim${headerVisible ? ' in-view' : ''}`}
                  style={{ '--anim-delay': `${0.25 + i * 0.1}s` } as React.CSSProperties}
                >
                  <div className="contact-item-icon">{item.icon}</div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <div className="contact-item-val">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={`map-embed will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.55s' } as React.CSSProperties}>
              <iframe
                src="https://www.google.com/maps?q=16.985521,82.229859&z=15&output=embed"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JobsNSkills Location"
              />
            </div>
          </div>

          {/* Contact CTA */}
          <div
            className={`contact-cta will-anim${ctaVisible ? ' in-view' : ''}`}
            ref={ctaRef as React.RefObject<HTMLDivElement>}
            style={{ '--anim-delay': '0.15s' } as React.CSSProperties}
          >
            <h3>Get in Touch</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
              Prefer to reach out directly? Call or email us — we typically respond within a few hours.
            </p>
            <div className="contact-cta-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="tel:+918143688049" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
                </svg>
                Call +91 81436 88049
              </a>
              <a href="mailto:contact.jobsnskills@gmail.com" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M22 7l-10 7L2 7"/>
                </svg>
                Email contact.jobsnskills@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import React from 'react'
