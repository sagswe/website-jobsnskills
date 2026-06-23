import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion'

export const HeroBackground: React.FC = () => {
  const frame = useCurrentFrame()

  // Primary orb top-right — slow breathing, period 10 s (300 frames)
  const orb1Scale = interpolate(frame, [0, 150, 300], [1, 1.18, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const orb1Opacity = interpolate(frame, [0, 150, 300], [0.13, 0.22, 0.13], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Secondary orb bottom-left — offset phase
  const orb2Scale = interpolate(frame, [0, 100, 200, 300], [1, 1.12, 0.92, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const orb2Opacity = interpolate(frame, [0, 100, 200, 300], [0.08, 0.15, 0.07, 0.08], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Accent green orb — drifts left/right
  const orb3X = interpolate(frame, [0, 150, 300], [38, 50, 38], {
    easing: Easing.inOut(Easing.sin),
  })
  const orb3Opacity = interpolate(frame, [0, 75, 150, 225, 300], [0.05, 0.1, 0.05, 0.1, 0.05], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Shimmer line — sweeps diagonally once per loop
  const shimmerX = interpolate(frame, [0, 300], [-30, 130], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const shimmerOpacity = interpolate(
    frame,
    [0, 30, 200, 260, 300],
    [0, 0.4, 0.4, 0, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  )

  return (
    <AbsoluteFill style={{ background: 'transparent', overflow: 'hidden' }}>
      {/* Primary glow — top right */}
      <div
        style={{
          position: 'absolute',
          width: 700, height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(99,102,241,${orb1Opacity}) 0%, transparent 70%)`,
          right: -150, top: -220,
          transform: `scale(${orb1Scale})`,
          transformOrigin: 'center',
        }}
      />

      {/* Secondary glow — bottom left */}
      <div
        style={{
          position: 'absolute',
          width: 520, height: 520,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(167,139,250,${orb2Opacity}) 0%, transparent 70%)`,
          left: -110, bottom: -130,
          transform: `scale(${orb2Scale})`,
          transformOrigin: 'center',
        }}
      />

      {/* Accent green orb — centre-left */}
      <div
        style={{
          position: 'absolute',
          width: 360, height: 360,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(52,211,153,${orb3Opacity}) 0%, transparent 70%)`,
          left: `${orb3X}%`,
          top: '40%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Diagonal shimmer */}
      <div
        style={{
          position: 'absolute',
          width: '55%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(129,140,248,0.45), transparent)',
          top: '42%',
          left: `${shimmerX}%`,
          transform: 'rotate(-12deg) scaleX(2.5)',
          opacity: shimmerOpacity,
        }}
      />
    </AbsoluteFill>
  )
}
