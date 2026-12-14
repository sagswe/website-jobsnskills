import { useEffect, useRef, useState } from 'react'

const TOOLS = [
  { name: 'Python',           color: '#3572A5' },
  { name: 'PyTorch',          color: '#DA4328' },
  { name: 'TensorFlow',       color: '#FF6F00' },
  { name: 'HuggingFace',      color: '#FFD600' },
  { name: 'Scikit-learn',     color: '#00C7B7' },
  { name: 'Snowflake',        color: '#29B5E8' },
  { name: 'Databricks',       color: '#FF3621' },
  { name: 'Microsoft Fabric', color: '#0078D4' },
  { name: 'dbt',              color: '#FF694A' },
  { name: 'Apache Airflow',   color: '#017CEE' },
  { name: 'FastAPI',          color: '#009688' },
  { name: 'Docker',           color: '#2496ED' },
  { name: 'Git & GitHub',     color: '#F05032' },
  { name: 'Harness Engineering', color: '#13ADC7' },
  { name: 'Kali Linux',       color: '#557C94' },
  { name: 'Bash',             color: '#4EAA25' },
  { name: 'Nmap',             color: '#2C76C5' },
  { name: 'Metasploit',       color: '#2878B5' },
  { name: 'pfSense',          color: '#3B78AE' },
  { name: 'CyberArk',         color: '#4389C8' },
  { name: 'Splunk',           color: '#E55B3C' },
  { name: 'Wazuh',            color: '#4AADE8' },
]

export default function Tools() {
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [gridVisible, setGridVisible] = useState(false)

  useEffect(() => {
    const observe = (el: HTMLElement, setter: (v: boolean) => void) => {
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { setter(true); obs.disconnect() } },
        { threshold: 0.1 },
      )
      obs.observe(el)
      return obs
    }
    const o1 = headerRef.current && observe(headerRef.current, setHeaderVisible)
    const o2 = gridRef.current && observe(gridRef.current, setGridVisible)
    return () => { o1 && o1.disconnect(); o2 && o2.disconnect() }
  }, [])

  return (
    <section id="tools">
      <div className="container">
        <div className="tools-header" ref={headerRef}>
          <span className={`section-tag will-anim${headerVisible ? ' in-view' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
            </svg>
            Tech Stack
          </span>
          <h2 className={`section-title will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.1s' } as React.CSSProperties}>
            Tools You'll Master
          </h2>
          <p className={`section-sub will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.18s', margin: '0 auto' } as React.CSSProperties}>
            Every tool on this list appears regularly on job descriptions in the industry right now.
          </p>
        </div>

        <div className="tools-grid" ref={gridRef}>
          {TOOLS.map((tool, i) => (
            <span
              key={i}
              className={`tool-pill will-anim-left${gridVisible ? ' in-view' : ''}`}
              style={{
                '--anim-delay': `${i * 0.04}s`,
                '--tool-color': tool.color,
                '--tool-float-delay': `${i * -0.38}s`,
                '--tool-cloud-delay': `${i * -0.57}s`,
                '--tool-tilt-start': `${i % 2 === 0 ? -1.4 : 1.4}deg`,
                '--tool-tilt-end': `${i % 2 === 0 ? 1.2 : -1.2}deg`,
              } as React.CSSProperties}
            >
              <span className="tool-pill-inner">
                <span className="dot" />
                <span className="tool-name">{tool.name}</span>
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

import React from 'react'
