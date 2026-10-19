'use client'

import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { MagneticButton } from './magnetic-button'

const TECHFEST_URL = 'https://techfest.org'

export function FinalSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-25% 0px' })
  const reduced = useReducedMotion()
  const [sync, setSync] = useState(0)
  const complete = sync >= 100

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setSync(100)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 2400)
      setSync(Math.round((1 - Math.pow(1 - t, 2.2)) * 100))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced])

  const blocks = Math.round(sync / 5)

  return (
    <section id="final" aria-labelledby="final-title" className="relative isolate scroll-mt-16 overflow-hidden border-t border-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="size-[140vmin] animate-spin-slow rounded-full border border-line" />
        <div className="absolute size-[100vmin] animate-spin-rev rounded-full border border-dashed border-signal/15" />
        <div className="absolute size-[60vmin] rounded-full border border-line" />
        <motion.div
          className="absolute size-[70vmin] rounded-full bg-[radial-gradient(circle,rgba(62,230,255,0.22),transparent_65%)]"
          animate={{ opacity: complete ? 1 : 0.2, scale: complete ? 1 : 0.7 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]" />

      <div ref={ref} className="mx-auto flex min-h-svh max-w-[1600px] flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
        <div className="w-full max-w-xl" role="status" aria-live="polite">
          <p className="text-[10px] tracking-[0.35em] text-muted-foreground uppercase sm:text-xs">Human–machine synchronization</p>
          <p className="mt-4 flex items-center justify-center gap-3 text-sm text-signal tabular-nums sm:text-lg" aria-label={`${sync} percent synchronized`}>
            <span aria-hidden="true" className="tracking-[-0.05em]">
              {'█'.repeat(blocks)}
              <span className="text-line">{'█'.repeat(20 - blocks)}</span>
            </span>
            <span className="w-12 text-left">{sync}%</span>
          </p>
          <p className="mt-4 text-[10px] tracking-[0.35em] uppercase sm:text-xs">
            <span className="text-muted-foreground">Status: </span>
            <span className={complete ? 'text-signal glow-signal' : 'text-foreground'}>
              {complete ? 'Evolution complete.' : 'Synchronizing…'}
            </span>
          </p>
        </div>

        <motion.div
          initial={false}
          animate={complete ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 30, filter: 'blur(10px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16"
        >
          <h2 id="final-title" className="font-display text-[clamp(2.2rem,8vw,7.5rem)] leading-[0.92] font-bold text-balance">
            <span className="block">The future doesn&apos;t wait.</span>
            <span className="mt-2 block text-signal glow-signal">Enter Techfest.</span>
          </h2>

          <div className="mt-12 flex justify-center">
            <MagneticButton href={TECHFEST_URL} external size="lg">
              Enter the extraordinary
            </MagneticButton>
          </div>

          <p className="mt-14 font-display text-xs leading-relaxed font-bold tracking-[0.4em] uppercase sm:text-sm">
            Techfest
            <br />
            <span className="text-muted-foreground">IIT Bombay</span>
            <br />
            <span className="text-signal">2026–27</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
