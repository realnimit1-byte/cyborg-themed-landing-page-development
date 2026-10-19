'use client'

import { useEffect } from 'react'

const RADIUS = 220

/**
 * Sets a `--p` CSS variable (0 → 1) on every `[data-proximity]` element based on
 * how close the pointer is, so HUD lines and labels light up as the cursor approaches.
 */
export function ProximityField() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let frame = 0
    let x = -9999
    let y = -9999

    const update = () => {
      frame = 0
      const nodes = document.querySelectorAll<HTMLElement | SVGElement>('[data-proximity]')
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect()
        if (rect.bottom < -RADIUS || rect.top > window.innerHeight + RADIUS) return
        const dx = Math.max(rect.left - x, 0, x - rect.right)
        const dy = Math.max(rect.top - y, 0, y - rect.bottom)
        const distance = Math.hypot(dx, dy)
        const p = Math.max(0, 1 - distance / RADIUS)
        node.style.setProperty('--p', p.toFixed(3))
      })
    }

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
