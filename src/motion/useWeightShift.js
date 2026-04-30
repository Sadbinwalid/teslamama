import { useMemo } from 'react'
import { useProximityHover } from './useProximityHover'

// Font-weight shift driven by cursor proximity. Fluid Functionalism uses
// weight transitions instead of (or alongside) color/scale to signal
// interactivity — typography that "leans in" as you approach. Requires a
// variable font; Inter (the project default) supports it.
export function useWeightShift({ from = 400, to = 600, radius = 120 } = {}) {
  const [ref, proximity] = useProximityHover(radius)
  const style = useMemo(
    () => ({
      // Variable-font weight axis. Linear interpolation works because the
      // proximity value already encodes a smooth falloff.
      fontVariationSettings: `"wght" ${from + (to - from) * proximity}`,
      // Smooth out micro-jitter from rapid pointer events.
      transition: 'font-variation-settings 120ms linear',
    }),
    [from, to, proximity],
  )
  return [ref, style, proximity]
}
