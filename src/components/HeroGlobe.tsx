import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Skill labels rendered as 3D sprites floating inside the glass sphere.
 * Edit this array to change the labels shown on the globe.
 */
const SKILL_LABELS: string[] = [
  'Python',
  'NumPy',
  'Pandas',
  'Matplotlib',
  'SQL',
  'dbt',
  'Agentic AI',
  'LangChain',
  'LangGraph',
  'Databricks',
  'Harness Engineering',
  'Machine Learning',
  'Airflow',
  'Kafka',
  'Snowflake',
  'Docker',
  'Microsoft Fabric',
  'LLM',
  'Delta Lake',
  'PySpark',
  'PyTorch',
  'Transformer Models',
  'ETL Pipelines',
]

/** Build a rounded-pill canvas texture for a skill label. */
function makeLabelTexture(text: string): THREE.Texture {
  const fontSize = 32
  const padX = 22
  const padY = 22
  const radius = 26

  // Measure text width with a temporary context
  const measure = document.createElement('canvas').getContext('2d')!
  measure.font = `700 ${fontSize}px 'Space Grotesk', system-ui, sans-serif`
  const textWidth = measure.measureText(text).width

  const width = Math.ceil(textWidth + padX * 2)
  const height = fontSize + padY * 2

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!

  // Rounded pill path
  const r = Math.min(radius, height / 2)
  ctx.beginPath()
  ctx.moveTo(r, 0)
  ctx.arcTo(width, 0, width, height, r)
  ctx.arcTo(width, height, 0, height, r)
  ctx.arcTo(0, height, 0, 0, r)
  ctx.arcTo(0, 0, width, 0, r)
  ctx.closePath()

  // Gradient background fill — light, translucent
  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, 'rgba(240, 253, 250, 0.85)')
  grad.addColorStop(1, 'rgba(204, 251, 241, 0.75)')
  ctx.fillStyle = grad
  ctx.fill()

  // Teal border
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(20, 184, 166, 0.9)'
  ctx.stroke()

  // Label text
  ctx.font = `700 ${fontSize}px 'Space Grotesk', system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#0f766e'
  ctx.shadowColor = 'rgba(45, 212, 191, 0.5)'
  ctx.shadowBlur = 6
  ctx.fillText(text, width / 2, height / 2)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export default function HeroGlobe({ visible }: { visible: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible || !mountRef.current) return

    const mount = mountRef.current
    const width = mount.clientWidth
    const height = mount.clientHeight

    // ── Renderer ──────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    mount.appendChild(renderer.domElement)

    // ── Scene & Camera ─────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 0, 6.2)

    // ── Environment (RoomEnvironment for glass reflections) ─
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    // ── Glass Sphere ───────────────────────────────────────
    const sphereGeo = new THREE.IcosahedronGeometry(2, 6)
    const glassMat = new THREE.MeshPhysicalMaterial({
      transmission: 1.0,
      thickness: 0.5,
      roughness: 0.0,
      metalness: 0,
      ior: 1.2,
      attenuationColor: new THREE.Color(0x2dd4bf),
      attenuationDistance: 12,
      clearcoat: 0.3,
      clearcoatRoughness: 0.1,
      envMapIntensity: 0.6,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const sphere = new THREE.Mesh(sphereGeo, glassMat)
    scene.add(sphere)

    // ── Wireframe overlay (sci-fi edge) ────────────────────
    const wireGeo = new THREE.IcosahedronGeometry(2.015, 2)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    })
    const wireframe = new THREE.Mesh(wireGeo, wireMat)
    sphere.add(wireframe)

    // ── Surface markers (show sphere rotation) ─────────────
    // Small glowing dots scattered on the outer surface
    const markerCount = 40
    const markerGeo = new THREE.SphereGeometry(0.035, 12, 12)
    const markerColors = [
      0x5eead4, // teal
      0x2dd4bf, // teal-400
      0x14b8a6, // teal-500
      0x99f6e4, // teal-200
      0xfbbf24, // amber
      0xfb923c, // orange
      0xa78bfa, // violet
      0x60a5fa, // blue
    ]
    for (let i = 0; i < markerCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = 2 * Math.PI * u
      const phi = Math.acos(2 * v - 1)
      const r = 2.02
      const markerMat = new THREE.MeshBasicMaterial({
        color: markerColors[Math.floor(Math.random() * markerColors.length)],
        transparent: true,
        opacity: 0.85 + Math.random() * 0.15,
      })
      const marker = new THREE.Mesh(markerGeo, markerMat)
      marker.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      )
      sphere.add(marker)
    }

    // A few brighter "longitude" arcs to make rotation obvious
    const arcMat = new THREE.LineBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.25,
    })
    for (let a = 0; a < 3; a++) {
      const angle = (a / 3) * Math.PI
      const pts: THREE.Vector3[] = []
      for (let s = 0; s <= 64; s++) {
        const t = (s / 64) * Math.PI * 2
        pts.push(
          new THREE.Vector3(
            2.01 * Math.cos(t) * Math.sin(angle),
            2.01 * Math.sin(t),
            2.01 * Math.cos(t) * Math.cos(angle),
          ),
        )
      }
      const arcGeo = new THREE.BufferGeometry().setFromPoints(pts)
      sphere.add(new THREE.Line(arcGeo, arcMat))
    }

    // ── Skill Label Sprites ────────────────────────────────
    type Label = {
      sprite: THREE.Sprite
      basePos: THREE.Vector3
      amp: THREE.Vector3
      speed: THREE.Vector3
      phase: THREE.Vector3
      baseOpacity: number
      baseScale: THREE.Vector2
    }
    const labels: Label[] = []
    const spriteGroup = new THREE.Group()
    // Parented to the sphere (not the scene) so labels orbit together with
    // the glass shell/markers instead of sitting still while the sphere spins.
    sphere.add(spriteGroup)

    SKILL_LABELS.forEach((name, i) => {
      const tex = makeLabelTexture(name)
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        opacity: 1.0,
      })
      const sprite = new THREE.Sprite(mat)
      // Scale sprite to match canvas aspect ratio
      const img = tex.image as HTMLCanvasElement
      const aspect = img.width / img.height
      const scale = 0.28
      sprite.scale.set(scale * aspect, scale, 1)

      // Randomized oscillation parameters — moderate drift near edges
      const rand = () => 0.12 + Math.random() * (0.25 - 0.12)
      const randSpeed = () => 0.14 + Math.random() * (0.56 - 0.14)
      const amp = new THREE.Vector3(rand(), rand(), rand())

      // Distribute labels closer to the sphere's edges (not just center),
      // but cap the radius by this label's own pill width + drift range so
      // wider labels ("ETL Pipelines", "Kubernetes") don't poke their edges
      // through the glass shell (radius 2) the way a fixed radius range did
      const n = SKILL_LABELS.length
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n)
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5)
      const halfWidth = (scale * aspect) / 2
      const driftMargin = Math.max(amp.x, amp.z)
      const shellRadius = 1.95
      const minRadius = 1.0
      const maxRadius = Math.max(minRadius, shellRadius - halfWidth - driftMargin)
      const radius = minRadius + Math.random() * (maxRadius - minRadius)
      const basePos = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
      )
      sprite.position.copy(basePos)

      labels.push({
        sprite,
        basePos,
        amp,
        speed: new THREE.Vector3(randSpeed(), randSpeed(), randSpeed()),
        phase: new THREE.Vector3(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
        ),
        baseOpacity: 0.75 + Math.random() * 0.2,
        baseScale: new THREE.Vector2(scale * aspect, scale),
      })
      spriteGroup.add(sprite)
    })

    // ── Floating particles (additive blend) ────────────────
    const particleCount = 180
    const particleGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      // Random points inside sphere of radius 1.9
      const r = 1.9 * Math.cbrt(Math.random())
      const u = Math.random() * 2 - 1
      const a = Math.random() * Math.PI * 2
      const s = Math.sqrt(1 - u * u)
      positions[i * 3] = r * s * Math.cos(a)
      positions[i * 3 + 1] = r * s * Math.sin(a)
      positions[i * 3 + 2] = r * u
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    // Soft circular particle sprite
    const partCanvas = document.createElement('canvas')
    partCanvas.width = 64
    partCanvas.height = 64
    const pctx = partCanvas.getContext('2d')!
    const pgrad = pctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    pgrad.addColorStop(0, 'rgba(255,255,255,1)')
    pgrad.addColorStop(0.3, 'rgba(167,243,224,0.8)')
    pgrad.addColorStop(1, 'rgba(45,212,191,0)')
    pctx.fillStyle = pgrad
    pctx.fillRect(0, 0, 64, 64)
    const partTex = new THREE.CanvasTexture(partCanvas)

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      map: partTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.7,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ── Lights (subtle, environment does most of the work) ─
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))
    const key = new THREE.DirectionalLight(0xffffff, 0.8)
    key.position.set(4, 3, 5)
    scene.add(key)
    const rim = new THREE.PointLight(0x2dd4bf, 1.2, 20)
    rim.position.set(-4, -2, -3)
    scene.add(rim)

    // ── Animation loop ─────────────────────────────────────
    const clock = new THREE.Clock()
    let raf = 0
    const sphereRotSpeed = (9 * Math.PI) / 180 // ~9°/s — gentle, readable spin

    const animate = () => {
      // getDelta() also advances the clock's internal elapsed time, so read
      // elapsedTime from it afterward rather than calling getElapsedTime()
      // separately (that would consume its own near-zero delta each frame).
      const dt = clock.getDelta()
      const t = clock.elapsedTime

      // Slow Y-axis rotation of the glass shell (labels are children, so
      // they orbit along with it)
      sphere.rotation.y += sphereRotSpeed * dt

      // Independent sinusoidal drift for each label, plus a depth cue so
      // labels swinging toward the back of the sphere fade/shrink slightly —
      // reinforces that they're floating inside the globe, not on top of it
      for (const l of labels) {
        l.sprite.position.x =
          l.basePos.x + Math.sin(t * l.speed.x + l.phase.x) * l.amp.x
        l.sprite.position.y =
          l.basePos.y + Math.sin(t * l.speed.y + l.phase.y) * l.amp.y
        l.sprite.position.z =
          l.basePos.z + Math.sin(t * l.speed.z + l.phase.z) * l.amp.z

        // Local z rotated by the sphere's current spin, giving depth
        // relative to the camera (which looks down -Z at the sphere)
        const worldZ =
          l.sprite.position.x * Math.sin(sphere.rotation.y) +
          l.sprite.position.z * Math.cos(sphere.rotation.y)
        const depth = THREE.MathUtils.clamp((worldZ + 1.8) / 3.6, 0, 1)

        const mat = l.sprite.material as THREE.SpriteMaterial
        const pulse = l.baseOpacity + Math.sin(t * 1.5 + l.phase.x) * 0.12
        mat.opacity = pulse * (0.4 + 0.6 * depth)

        const depthScale = 0.82 + 0.3 * depth
        l.sprite.scale.set(
          l.baseScale.x * depthScale,
          l.baseScale.y * depthScale,
          1,
        )
      }

      // Gentle particle rotation
      particles.rotation.y -= 0.05 * dt
      particles.rotation.x += 0.02 * dt

      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    // ── Resize handling ────────────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (w === 0 || h === 0) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)

    // ── Cleanup ────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      labels.forEach((l) => {
        ;(l.sprite.material as THREE.SpriteMaterial).map?.dispose()
        l.sprite.material.dispose()
      })
      sphereGeo.dispose()
      glassMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      markerGeo.dispose()
      sphere.children.forEach((c) => {
        if (c instanceof THREE.Mesh) {
          const mat = c.material
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose())
          } else {
            mat.dispose()
          }
        }
      })
      particleGeo.dispose()
      particleMat.dispose()
      partTex.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [visible])

  return (
    <div
      ref={mountRef}
      className={`hero-globe${visible ? ' hero-globe--visible' : ''}`}
      aria-hidden="true"
    />
  )
}
