import { useEffect, useState } from 'react'

const EASE_OUT_CUBIC = (t: number) => 1 - (1 - t) ** 3

/** Animates a number from 0 to `target` over `durationMs`, easing out. Re-runs whenever `target` changes. */
export function useCountUp(target: number, durationMs = 900): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      setValue(target * EASE_OUT_CUBIC(t))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(raf)
  }, [target, durationMs])

  return value
}
