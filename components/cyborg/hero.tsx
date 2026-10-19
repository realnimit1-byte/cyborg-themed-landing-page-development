'use client'

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import { asset } from '@/lib/asset'
import { useBooted } from '@/lib/boot-store'
import { cn } from '@/lib/utils'
import { CircuitTraces } from './circuit-traces'
import { MagneticButton } from './magnetic-button'

const HUD = [
  { label: 'Neural link', value: 'ACTIVE', side: 'left', top: '18%' },
  { label: 'Biometric sync', value: 'STABLE', side: 'left', top: '58%' },
  { label: 'Vision system', value: 'ONLINE', side: 'right', top: '12%' },
  { label: 'Synthetic core', value: 'CORE', side: 'right', top: '42%' },
  { label: 'AI interface', value: 'CONNECTED', side: 'right', top: '72%' },
] as const

const EASE = [0.16, 1, 0.3, 1] as const

function useCoreReading() {
  const [value, setValue] = useState(98.7)
  useEffect(() => {
    const id = window.setInterval(() => {
      setValue(98.7 + (Math.random() - 0.5) * 0.2)
    }, 1400)
    return () => clearInterval(id)
  }, [])
  return `${value.toFixed(1)}%`
}

function HudTag({ label, value, side }: { label: string; value: string; side: 'left' | 'right' }) {
  return (
    <div
      data-proximity
      className={cn('flex items-center gap-3', side === 'right' ? 'flex-row-reverse text-right' : 'text-left')}
    >
      <div className="border-x border-signal/30 bg-background/50 px-3 py-2 backdrop-blur-sm">
        <p className="proximity-text text-[10px] tracking-[0.25em] uppercase">{label}</p>
        <p className="text-xs tracking-[0.2em] text-signal tabular-nums">{value}</p>
      </div>
      <svg aria-hidden="true" width="72" height="12" viewBox="0 0 72 12" className={side === 'right' ? 'rotate-180' : ''}>
        <path d="M0 6 H56 L66 1" className="proximity-line" fill="none" />
        <circle cx="66" cy="1.5" r="1.5" fill="var(--signal)" />
      </svg>
    </div>
  )
}

export function Hero() {
  const booted = useBooted()
  const reduced = useReducedMotion()
  const core = useCoreReading()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const figureX = useTransform(sx, (v) => v * 16)
  const figureY = useTransform(sy, (v) => v * 10)
  const figureRotate = useTransform(sx, (v) => v * 3)
  const hudX = useTransform(sx, (v) => v * -26)
  const hudY = useTransform(sy, (v) => v * -14)
  const gridX = useTransform(sx, (v) => v * 8)

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (event: PointerEvent) => {
      mx.set((event.clientX / window.innerWidth) * 2 - 1)
      my.set((event.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my, reduced])

  const show = booted ? 'show' : 'hidden'

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-20">
      <motion.div
        aria-hidden="true"
        style={{ x: gridX }}
        className="bg-grid absolute -inset-10 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_50%_40%,rgba(62,230,255,0.12),transparent_70%)]" />
      <CircuitTraces className="-z-10 opacity-70" />

      <div className="pointer-events-none absolute inset-x-5 top-20 z-10 flex justify-between text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:inset-x-8">
        <span>Theme // 2026–27</span>
        <span className="hidden sm:inline">19.1334° N · 72.9133° E</span>
        <span>
          REC <span className="animate-blink text-pulse">●</span>
        </span>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 items-center justify-center px-4">
        <motion.div
          className="relative w-full max-w-[1100px]"
          initial={false}
          animate={show}
          variants={{ hidden: { opacity: 0, scale: 1.08, filter: 'blur(12px)' }, show: { opacity: 1, scale: 1, filter: 'blur(0px)' } }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <motion.div
            style={{ x: figureX, y: figureY, rotateY: figureRotate, transformPerspective: 1200 }}
            className="relative mx-auto aspect-square w-[min(88vw,520px)] overflow-hidden sm:aspect-[16/10] sm:w-full"
          >
            <img
              src={asset('/images/cyborg-hero.png')}
              alt="An original biomechanical cyborg figure formed from glowing cyan circuitry and neural filaments"
              className="h-full w-full object-cover object-top [mask-image:radial-gradient(ellipse_60%_75%_at_50%_42%,black_45%,transparent_100%)] sm:object-center"
              fetchPriority="high"
            />
            <div aria-hidden="true" className="scanlines absolute inset-0" />
            <div aria-hidden="true" className="absolute inset-x-[18%] top-0 h-[10%] animate-scan">
              <div className="h-full w-full bg-gradient-to-b from-transparent via-signal/25 to-transparent" />
              <div className="absolute inset-x-0 top-1/2 h-px bg-signal shadow-[0_0_14px_var(--signal)]" />
            </div>
            <div aria-hidden="true" className="absolute top-[28%] left-1/2 size-28 -translate-x-1/2 border border-signal/30 sm:size-36">
              <span className="absolute -top-px -left-px size-3 border-t border-l border-signal" />
              <span className="absolute -top-px -right-px size-3 border-t border-r border-signal" />
              <span className="absolute -bottom-px -left-px size-3 border-b border-l border-signal" />
              <span className="absolute -right-px -bottom-px size-3 border-r border-b border-signal" />
              <span className="absolute -bottom-6 left-0 text-[9px] tracking-[0.25em] text-signal">ID: HMN-MCH/01</span>
            </div>
          </motion.div>

          <motion.div style={{ x: hudX, y: hudY }} className="pointer-events-none absolute inset-0 hidden lg:block">
            {HUD.map((tag, i) => (
              <motion.div
                key={tag.label}
                className="pointer-events-auto absolute"
                style={{ top: tag.top, [tag.side]: '2%' }}
                initial={false}
                animate={show}
                variants={{ hidden: { opacity: 0, x: tag.side === 'left' ? -20 : 20 }, show: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.12, ease: EASE }}
              >
                <HudTag label={tag.label} value={tag.value === 'CORE' ? core : tag.value} side={tag.side} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 -mt-[14vw] px-4 sm:-mt-[10vw] lg:-mt-[9vw]">
        <motion.h1
          id="hero-title"
          initial={false}
          animate={show}
          variants={{ hidden: { opacity: 0, y: 60, letterSpacing: '0.3em' }, show: { opacity: 1, y: 0, letterSpacing: '-0.02em' } }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          className="text-center font-display text-[clamp(3.4rem,15vw,14rem)] leading-[0.85] font-bold"
        >
          <span className="glitch bg-gradient-to-b from-foreground via-foreground to-foreground/20 bg-clip-text text-transparent" data-text="CYBORG">
            CYBORG
          </span>
        </motion.h1>
        <motion.p
          initial={false}
          animate={show}
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-3 flex items-center justify-center gap-3 text-center text-[11px] tracking-[0.35em] text-signal uppercase sm:text-sm"
        >
          <span aria-hidden="true" className="hidden h-px w-12 bg-signal/50 sm:block" />
          The Human–Machine Frontier
          <span aria-hidden="true" className="hidden h-px w-12 bg-signal/50 sm:block" />
        </motion.p>
      </div>

      <motion.div
        initial={false}
        animate={show}
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 1, delay: 0.9, ease: EASE }}
        className="relative z-10 mx-auto mt-8 grid w-full max-w-[1600px] gap-8 px-5 pb-8 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:items-end"
      >
        <div className="max-w-sm text-center md:text-left">
          <p className="text-xs tracking-[0.3em] text-foreground uppercase">Techfest, IIT Bombay 2026–27</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Where human imagination meets machine intelligence.
          </p>
        </div>

        <a
          href="#human"
          className="order-last flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-signal md:order-none"
        >
          Scroll to initiate synchronization
          <span aria-hidden="true" className="animate-float-y text-signal">
            ↓
          </span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
          <MagneticButton href="#human">Enter the future</MagneticButton>
          <MagneticButton href="#techfest" variant="ghost">
            Explore Techfest
          </MagneticButton>
        </div>
      </motion.div>

      <div className="relative z-10 grid grid-cols-2 gap-px border-t border-line bg-line text-[10px] tracking-[0.2em] uppercase sm:grid-cols-5 lg:hidden">
        {HUD.map((tag) => (
          <div key={tag.label} className="bg-background px-4 py-3 last:col-span-2 sm:last:col-span-1">
            <p className="text-muted-foreground">{tag.label}</p>
            <p className="mt-1 text-signal tabular-nums">{tag.value === 'CORE' ? core : tag.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
