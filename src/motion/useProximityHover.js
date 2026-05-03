import { useEffect, useRef, useState } from 'react'

// Proximity hover: returns 0..1 indicating cursor closeness to the element,
// where 1 = inside or touching, 0 = beyond `radius` px away. The point is
// to let components anticipate interaction (subtle lift, glow, weight shift)
// before the cursor actually lands — a core Fluid Functionalism pattern.
export function useProximityHover(radius = 120) {
  const ref = useRef(null)
  const [proximity, setProximity] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        // Distance from cursor to nearest edge of the element's bounding box.
        const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right)
        const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom)
        const distance = Math.hypot(dx, dy)
        // Linear falloff inside the radius; 0 once beyond it.
        const next = distance >= radius ? 0 : 1 - distance / radius
        setProximity(next)
      })
    }

    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [radius])

  return [ref, proximity]
}
