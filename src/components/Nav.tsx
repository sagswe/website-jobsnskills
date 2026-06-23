import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

interface NavProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
  introComplete: boolean
}

export default function Nav({ theme, toggleTheme, introComplete }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/' || location.pathname === ''

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleSectionClick = (sectionId: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    if (isHome) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/', { state: { scrollTo: sectionId } })
    }
  }

  return (
    <nav
      className={introComplete ? 'nav-entered' : 'nav-hidden'}
      style={{ boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.2)' : 'none' }}
    >
      <div className="container nav-inner">
        <Link to="/" className="logo" id="nav-logo-anchor" onClick={isHome ? (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) } : undefined}>
          <LogoIcon />
          <span className="flashy-underline">Jobs <span className="gradient-text funky-letter">N</span> Skills</span>
        </Link>
        <div className="nav-links">
          <Link to="/" onClick={handleSectionClick('courses')}>Courses</Link>
          <Link to="/" onClick={handleSectionClick('why')}>Why Us</Link>
          <Link to="/" onClick={handleSectionClick('tools')}>Tools</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/" onClick={handleSectionClick('contact')}>Contact</Link>
        </div>
        <div className="nav-right">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            <svg className="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
            <svg className="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
            </svg>
          </button>
          <Link to="/" onClick={handleSectionClick('contact')} className="btn btn-primary" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>
            Enroll Now
          </Link>
          <button
            className="nav-mobile-btn"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <Link to="/" onClick={handleSectionClick('courses')}>Courses</Link>
        <Link to="/" onClick={handleSectionClick('why')}>Why Us</Link>
        <Link to="/" onClick={handleSectionClick('tools')}>Tools</Link>
        <Link to="/blog" onClick={() => setMobileOpen(false)}>Blog</Link>
        <Link to="/" onClick={handleSectionClick('contact')}>Contact</Link>
      </div>
      {/* suppress unused theme warning — theme applied via CSS on html element */}
      <span style={{ display: 'none' }}>{theme}</span>
    </nav>
  )
}

function LogoIcon() {
  return (
    <svg className="logo-icon" viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" rx="14" fill="url(#lg1)"/>
      <path d="M10 16h12v-6H10v6zM18 10v18a4 4 0 01-4 4h-8v-6h4a2 2 0 002-2V10h6z" fill="white"/>
      <path d="M26 10h16v8H34v2h8a5 5 0 015 5v4a5 5 0 01-5 5H26v-8h13v-2h-7a5 5 0 01-5-5v-4a5 5 0 015-5z" fill="white"/>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1"/>
          <stop offset="100%" stopColor="#a78bfa"/>
        </linearGradient>
      </defs>
    </svg>
  )
}
