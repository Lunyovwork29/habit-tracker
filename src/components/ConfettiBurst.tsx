const COLORS = ['#7c5cff', '#22d3a6', '#f5c84c', '#ff6b5a']
const PIECES = Array.from({ length: 14 }, (_, i) => ({
  left: 8 + ((i * 37) % 84),
  delay: (i % 7) * 40,
  color: COLORS[i % COLORS.length],
  rotate: (i * 53) % 360,
}))

/** A one-shot burst of falling squares; mount it, let it play, then unmount after ~900ms. */
export function ConfettiBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className="absolute top-2 h-2 w-2 rounded-[2px]"
          style={{
            left: `${p.left}%`,
            background: p.color,
            transform: `rotate(${p.rotate}deg)`,
            animation: `confetti-fall 900ms ${p.delay}ms ease-in forwards`,
          }}
        />
      ))}
    </div>
  )
}
