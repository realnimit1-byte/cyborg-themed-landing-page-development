'use client'

import { useEffect, useRef } from 'react'

type Node = { bx: number; by: number; x: number; y: number; layer: number; phase: number }
type Edge = { a: number; b: number }
type Pulse = { edge: number; t: number; speed: number }

const LAYERS = [4, 7, 9, 7, 3]

export function NeuralNetwork({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let nodes: Node[] = []
    let edges: Edge[] = []
    const pulses: Pulse[] = []
    const pointer = { x: -9999, y: -9999 }
    let frame = 0
    let visible = false

    const build = () => {
      nodes = []
      edges = []
      const portrait = height > width
      LAYERS.forEach((count, layer) => {
        for (let i = 0; i < count; i++) {
          const along = (layer + 0.5) / LAYERS.length
          const across = (i + 1) / (count + 1)
          const jitter = (Math.sin(layer * 12.9 + i * 78.2) * 0.5) * 0.06
          const bx = (portrait ? across + jitter : along) * width
          const by = (portrait ? along : across + jitter) * height
          nodes.push({ bx, by, x: bx, y: by, layer, phase: Math.random() * Math.PI * 2 })
        }
      })
      nodes.forEach((n, i) => {
        nodes.forEach((m, j) => {
          if (m.layer === n.layer + 1 && Math.sin(i * 3.1 + j * 1.7) > -0.35) edges.push({ a: i, b: j })
        })
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
      if (reduced) draw(0)
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const influence = Math.min(width, height) * 0.35

      for (const n of nodes) {
        const dx = pointer.x - n.bx
        const dy = pointer.y - n.by
        const d = Math.hypot(dx, dy)
        const pull = d < influence ? (1 - d / influence) * 22 : 0
        const drift = reduced ? 0 : Math.sin(time * 0.001 + n.phase) * 3
        const tx = n.bx + (d ? (dx / d) * pull : 0)
        const ty = n.by + (d ? (dy / d) * pull : 0) + drift
        n.x += (tx - n.x) * 0.08
        n.y += (ty - n.y) * 0.08
      }

      for (const e of edges) {
        const a = nodes[e.a]
        const b = nodes[e.b]
        const mx = (a.x + b.x) / 2
        const my = (a.y + b.y) / 2
        const near = Math.max(0, 1 - Math.hypot(pointer.x - mx, pointer.y - my) / influence)
        ctx.strokeStyle = `rgba(62, 230, 255, ${0.07 + near * 0.5})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      if (!reduced) {
        if (pulses.length < 26 && Math.random() < 0.25) {
          pulses.push({ edge: Math.floor(Math.random() * edges.length), t: 0, speed: 0.008 + Math.random() * 0.014 })
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i]
          p.t += p.speed
          const e = edges[p.edge]
          if (!e || p.t >= 1) {
            pulses.splice(i, 1)
            continue
          }
          const a = nodes[e.a]
          const b = nodes[e.b]
          const x = a.x + (b.x - a.x) * p.t
          const y = a.y + (b.y - a.y) * p.t
          ctx.fillStyle = '#3ee6ff'
          ctx.shadowColor = '#3ee6ff'
          ctx.shadowBlur = 10
          ctx.beginPath()
          ctx.arc(x, y, 1.8, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      for (const n of nodes) {
        const near = Math.max(0, 1 - Math.hypot(pointer.x - n.x, pointer.y - n.y) / influence)
        const r = 2.5 + near * 3
        ctx.fillStyle = '#04060a'
        ctx.strokeStyle = `rgba(62, 230, 255, ${0.45 + near * 0.55})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(n.x, n.y, r + 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = near > 0.4 ? '#3ee6ff' : '#b9d9ec'
        ctx.beginPath()
        ctx.arc(n.x, n.y, r * 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time: number) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (reduced || frame) return
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      if (reduced) draw(0)
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('pointerdown', onMove)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('pointerdown', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label="Interactive neural network visualization. Nodes and connections respond to your cursor."
    />
  )
}
