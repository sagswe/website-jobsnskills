export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="logo" style={{ fontSize: '1.05rem' }}>
          <svg style={{ width: 32, height: 32 }} viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="14" fill="url(#lg2)"/>
            <path d="M10 16h12v-6H10v6zM18 10v18a4 4 0 01-4 4h-8v-6h4a2 2 0 002-2V10h6z" fill="white"/>
            <path d="M26 10h16v8H34v2h8a5 5 0 015 5v4a5 5 0 01-5 5H26v-8h13v-2h-7a5 5 0 01-5-5v-4a5 5 0 015-5z" fill="white"/>
            <defs>
              <linearGradient id="lg2" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366f1"/>
                <stop offset="100%" stopColor="#a78bfa"/>
              </linearGradient>
            </defs>
          </svg>
          <span className="flashy-underline">Jobs <span className="gradient-text funky-letter">N</span> Skills</span>
        </div>
        <div className="footer-copy">© 2025 JobsNSkills. All rights reserved. · Kakinada, Andhra Pradesh</div>
        <div className="footer-links">
          <a href="#courses">Courses</a>
          <a href="#why">About</a>
          <a href="#contact">Contact</a>
          <a href="mailto:contact.jobsnskills@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  )
}
