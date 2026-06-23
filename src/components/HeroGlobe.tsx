export default function HeroGlobe({ visible }: { visible: boolean }) {
  return (
    <div
      className={`hero-globe${visible ? ' hero-globe--visible' : ''}`}
      aria-hidden="true"
    >
      {/* Outer glow */}
      <div className="hero-globe-glow" />

      {/* Text ring rotating along Y-axis around the sphere */}
      <div className="hero-globe-ring-text">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hero-globe-ring-svg"
        >
          <defs>
            <linearGradient id="textShine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="25%" stopColor="#f0e6ff" />
              <stop offset="50%" stopColor="#a78bfa" />
              <stop offset="75%" stopColor="#f0e6ff" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="textShine2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.6" />
              <stop offset="30%" stopColor="#f0e6ff" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#c4b5fd" stopOpacity="1" />
              <stop offset="70%" stopColor="#f0e6ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.6" />
            </linearGradient>
            <filter id="textGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Full circular path around the globe for orbital text rotation */}
          <path
            id="orbit-path"
            d="M 55 200 A 145 145 0 1 1 345 200 A 145 145 0 1 1 55 200"
            fill="none"
          />

          {/* JOBS — orbits clockwise around the globe */}
          <text
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="800"
            fontSize="28"
            fill="url(#textShine2)"
            filter="url(#textGlow)"
            letterSpacing="6"
          >
            <textPath href="#orbit-path" startOffset="0%">
              <animate
                attributeName="startOffset"
                from="0%"
                to="100%"
                dur="25s"
                repeatCount="indefinite"
              />
              JOBS
            </textPath>
          </text>

          {/* and SKILLS — orbits 50% offset behind JOBS */}
          <text
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="800"
            fontSize="24"
            fill="url(#textShine2)"
            filter="url(#textGlow)"
            letterSpacing="4"
          >
            <textPath href="#orbit-path" startOffset="50%">
              <animate
                attributeName="startOffset"
                from="50%"
                to="150%"
                dur="25s"
                repeatCount="indefinite"
              />
              and SKILLS
            </textPath>
          </text>
        </svg>
      </div>

      {/* The rotating sphere with shallow grid lines */}
      <div className="hero-globe-spinner">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hero-globe-svg"
        >
          {/* Clip path for the sphere */}
          <defs>
            <clipPath id="sphereClip">
              <circle cx="200" cy="200" r="155" />
            </clipPath>

            <radialGradient id="sphereGrad" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#2a2a5a" />
              <stop offset="30%" stopColor="#151538" />
              <stop offset="65%" stopColor="#0a0a1e" />
              <stop offset="100%" stopColor="#03030a" />
            </radialGradient>

            <radialGradient id="innerShadowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="70%" stopColor="black" stopOpacity="0" />
              <stop offset="90%" stopColor="black" stopOpacity="0.4" />
              <stop offset="100%" stopColor="black" stopOpacity="0.7" />
            </radialGradient>

            <linearGradient id="highlightGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.3" />
              <stop offset="60%" stopColor="white" stopOpacity="0.08" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#818cf8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient id="ringGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0" />
              <stop offset="30%" stopColor="#a78bfa" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#818cf8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="ringGrad2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="30%" stopColor="#6366f1" stopOpacity="0.25" />
              <stop offset="70%" stopColor="#a78bfa" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Everything clipped to the sphere circle */}
          <g clipPath="url(#sphereClip)">
            {/* Sphere base — deep 3D gradient */}
            <circle cx="200" cy="200" r="155" fill="url(#sphereGrad)" />

            {/* Longitude lines — scroll left to simulate Y-axis spin */}
            <g className="globe-longitudes">
              {/* Repeating pattern of vertical arcs, wider than sphere for seamless scroll */}
              {Array.from({ length: 28 }, (_, i) => {
                const x = -120 + i * 24
                const distFromCenter = Math.abs(x - 200)
                const opacity = distFromCenter > 130 ? 0.08 : distFromCenter > 90 ? 0.18 : 0.28
                const sw = distFromCenter > 100 ? 0.4 : 0.6
                // Curve the line to follow sphere surface: wider at equator, converging at poles
                const poleX = 200 // all lines converge at poles
                return (
                  <path
                    key={i}
                    d={`M ${x} 45 Q ${x + (poleX - x) * 0.3} 200 ${x} 355`}
                    stroke="#818cf8"
                    strokeWidth={sw}
                    fill="none"
                    opacity={opacity}
                  />
                )
              })}
            </g>

            {/* Latitude lines — static */}
            <g className="globe-grid" opacity="0.3">
              <ellipse cx="200" cy="120" rx="130" ry="18" stroke="#818cf8" strokeWidth="0.6" fill="none" />
              <ellipse cx="200" cy="160" rx="148" ry="22" stroke="#818cf8" strokeWidth="0.6" fill="none" />
              <ellipse cx="200" cy="200" rx="155" ry="24" stroke="#a78bfa" strokeWidth="0.8" fill="none" />
              <ellipse cx="200" cy="240" rx="148" ry="22" stroke="#818cf8" strokeWidth="0.6" fill="none" />
              <ellipse cx="200" cy="280" rx="130" ry="18" stroke="#818cf8" strokeWidth="0.6" fill="none" />
            </g>

            {/* Dark inner shadow ring for 3D volume */}
            <circle
              cx="200" cy="200" r="155"
              fill="url(#innerShadowGrad)"
              opacity="0.6"
            />
          </g>

          {/* Specular highlight — soft reflection (outside clip for subtle bleed) */}
          <ellipse
            cx="155" cy="135" rx="70" ry="90"
            fill="url(#highlightGrad)"
            opacity="0.45"
            transform="rotate(-30 155 135)"
          />

          {/* Rim light */}
          <circle
            cx="200" cy="200" r="155"
            stroke="url(#rimGrad)"
            strokeWidth="1.2"
            fill="none"
            opacity="0.6"
          />

          {/* Orbital ring 1 */}
          <g className="globe-ring globe-ring--1" opacity="0.3">
            <ellipse cx="200" cy="200" rx="190" ry="55" stroke="url(#ringGrad1)" strokeWidth="1" fill="none" />
          </g>

          {/* Orbital ring 2 */}
          <g className="globe-ring globe-ring--2" opacity="0.18">
            <ellipse cx="200" cy="200" rx="175" ry="45" stroke="url(#ringGrad2)" strokeWidth="1" fill="none" />
          </g>
        </svg>
      </div>
    </div>
  )
}
