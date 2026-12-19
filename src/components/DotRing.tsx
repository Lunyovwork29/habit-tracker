interface DotRingProps {
  cx: number
  cy: number
  radius: number
  dotSize: number
  fraction: number
  totalDots: number
  color: string
}

export function DotRing({ cx, cy, radius, dotSize, fraction, totalDots, color }: DotRingProps) {
  const filledCount = Math.round(fraction * totalDots)

  return (
    <>
      {Array.from({ length: totalDots }, (_, i) => {
        const angle = ((-90 + i * (360 / totalDots)) * Math.PI) / 180
        const x = cx + radius * Math.cos(angle)
        const y = cy + radius * Math.sin(angle)
        const filled = i < filledCount

        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: dotSize,
              height: dotSize,
              left: x,
              top: y,
              transform: 'translate(-50%, -50%)',
              background: filled ? `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.8), ${color} 70%)` : 'var(--card2)',
              boxShadow: filled ? `0 0 8px ${color}, 0 0 2px rgba(255,255,255,0.4)` : undefined,
              transition: 'background 0.25s var(--ease), box-shadow 0.25s var(--ease)',
            }}
          />
        )
      })}
    </>
  )
}
