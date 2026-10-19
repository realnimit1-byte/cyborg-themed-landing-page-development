'use client'

import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { asset } from '@/lib/asset'
import { SectionTag } from './reveal'

const CROSSING_PATHS = [
  'M100 30 H70 L62 38 H40 L34 32 H8',
  'M100 52 H78 L70 44 H52 L46 50 H20',
  'M100 68 H82 L74 76 H48 L42 70 H14',
  'M100 86 H64 L56 80 H30',
  'M100 18 H86 L80 12 H56',
]

export function SynthesisSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const separation = useTransform(scrollYProgress, [0, 0.45], [9, 0])
  const humanX = useMotionTemplate`-${separation}%`
  const machineX = useMotionTemplate`${separation}%`
  const seam = useTransform(scrollYProgress, [0.35, 0.85], [50, 26])
  const machineClip = useMotionTemplate`inset(0 0 0 ${seam}%)`
  const seamLeft = useMotionTemplate`${seam}%`
  const circuitDraw = useTransform(scrollYProgress, [0.4, 0.9], [0, 1])
  const lineOne = useTransform(scrollYProgress, [0.08, 0.2, 0.55, 0.65], [0, 1, 1, 0.25])
  const lineOneY = useTransform(scrollYProgress, [0.08, 0.2], [30, 0])
  const lineTwo = useTransform(scrollYProgress, [0.62, 0.75], [0, 1])
  const lineTwoScale = useTransform(scrollYProgress, [0.62, 0.8], [1.25, 1])
  const glow = useTransform(scrollYProgress, [0.6, 0.95], [0, 0.6])
  const [sync, setSync] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => setSync(Math.round(Math.min(1, v / 0.9) * 100)))

  return (
    <section id="synthesis" ref={ref} aria-labelledby="synthesis-title" className="relative h-[320svh] scroll-mt-16 border-t border-line">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-6">
        <motion.div aria-hidden="true" style={{ opacity: glow }} className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_50%_50%,rgba(62,230,255,0.25),transparent_70%)]" />

        <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 sm:px-8">
          <SectionTag index="04" label="Synthesis" />
          <span className="hidden text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:inline">
            Merge <span className="text-signal tabular-nums">{String(sync).padStart(3, '0')}%</span>
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-5">
          <div className="relative h-full max-h-[62svh] w-full max-w-[min(92vw,1100px)]">
            <div className="absolute inset-y-0 left-0 hidden w-1/4 flex-col justify-center gap-2 md:flex">
              <p className="font-display text-sm font-bold tracking-[0.2em] uppercase">Human</p>
              <p className="text-[10px] leading-relaxed tracking-[0.2em] text-muted-foreground uppercase">
                Intuition · Emotion
                <br />
                Imagination · Ethics
              </p>
            </div>
            <div className="absolute inset-y-0 right-0 hidden w-1/4 flex-col items-end justify-center gap-2 text-right md:flex">
              <p className="font-display text-sm font-bold tracking-[0.2em] text-signal uppercase">Machine</p>
              <p className="text-[10px] leading-relaxed tracking-[0.2em] text-muted-foreground uppercase">
                Compute · Precision
                <br />
                Memory · Scale
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/5] h-full max-w-full">
              <motion.div style={{ x: humanX }} className="absolute inset-0 [clip-path:inset(0_50%_0_0)]">
                <img
                  src={asset('/images/synthesis-human.png')}
                  alt="Front-facing human portrait lit in cool blue"
                  loading="lazy"
                  className="h-full w-full origin-[50%_42%] scale-[1.32] object-cover"
                />
              </motion.div>

              <motion.div style={{ x: machineX }} className="absolute inset-0">
                <motion.div style={{ clipPath: machineClip }} className="absolute inset-0">
                  <img
                    src={asset('/images/synthesis-machine.png')}
                    alt="Front-facing machine face with glowing cyan circuitry"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <motion.div style={{ left: seamLeft }} aria-hidden="true" className="absolute inset-y-0 w-px bg-signal shadow-[0_0_18px_4px_var(--signal)]">
                  <span className="absolute top-1/4 -left-1 size-2 bg-signal" />
                  <span className="absolute top-3/4 -left-1 size-2 bg-signal" />
                </motion.div>
              </motion.div>

              <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
                {CROSSING_PATHS.map((d) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="var(--signal)"
                    strokeWidth="0.35"
                    vectorEffect="non-scaling-stroke"
                    style={{ pathLength: circuitDraw, filter: 'drop-shadow(0 0 3px var(--signal))' }}
                  />
                ))}
              </svg>

              <div aria-hidden="true" className="scanlines absolute inset-0" />
              <div aria-hidden="true" className="absolute inset-0 border border-line" />
              <span aria-hidden="true" className="absolute -top-px -left-px size-4 border-t border-l border-signal" />
              <span aria-hidden="true" className="absolute -right-px -bottom-px size-4 border-r border-b border-signal" />
            </div>
          </div>
        </div>

        <div className="relative mx-auto -mt-16 w-full max-w-[1600px] px-5 text-center sm:-mt-20 sm:px-8">
          <h2 id="synthesis-title" className="sr-only">
            The next revolution is not human or machine. It is both.
          </h2>
          <motion.p
            aria-hidden="true"
            style={{ opacity: lineOne, y: lineOneY }}
            className="font-display text-lg leading-tight font-bold text-balance sm:text-3xl lg:text-4xl"
          >
            The next revolution is not human <span className="text-muted-foreground">or</span> machine.
          </motion.p>
          <motion.p
            aria-hidden="true"
            style={{ opacity: lineTwo, scale: lineTwoScale }}
            className="glitch mt-2 font-display text-5xl leading-none font-bold text-signal glow-signal sm:text-7xl lg:text-8xl"
            data-text="IT IS BOTH."
          >
            IT IS BOTH.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
