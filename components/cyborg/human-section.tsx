'use client'

import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { asset } from '@/lib/asset'
import { Counter, Reveal, ScrambleText, SectionTag } from './reveal'

const SIGNALS = [
  { name: 'Creativity', value: 97.2, wave: 'M0 12 Q10 2 20 12 T40 12 T60 12 T80 12 T100 12 T120 12' },
  { name: 'Curiosity', value: 99.4, wave: 'M0 12 L12 12 L18 2 L24 22 L30 12 L60 12 L66 4 L72 20 L78 12 L120 12' },
  { name: 'Imagination', value: 94.8, wave: 'M0 12 Q15 0 30 12 Q45 24 60 12 Q75 0 90 12 Q105 24 120 12' },
  { name: 'Intuition', value: 91.6, wave: 'M0 12 C20 12 20 4 40 4 S60 20 80 20 S100 12 120 12' },
]

const OVERLAY_PATHS = [
  'M800 250 C760 200 700 180 650 200',
  'M800 250 C850 190 930 170 980 220',
  'M800 250 L800 120 L860 90',
  'M800 250 L700 300 L640 300',
  'M800 250 L900 320 L960 300',
  'M800 250 C820 330 840 400 830 520',
  'M640 300 L580 330 L560 390',
  'M980 220 L1040 250',
  'M830 520 L860 620 L900 700',
]

const OVERLAY_NODES = [
  [800, 250],
  [650, 200],
  [980, 220],
  [860, 90],
  [640, 300],
  [960, 300],
  [830, 520],
  [560, 390],
  [1040, 250],
  [900, 700],
]

export function HumanSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const draw = useTransform(scrollYProgress, [0.25, 0.7], [0, 1])
  const nodeOpacity = useTransform(scrollYProgress, [0.4, 0.7], [0, 1])
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const [augmentation, setAugmentation] = useState(0)

  useMotionValueEvent(draw, 'change', (v) => setAugmentation(Math.round(Math.max(0, Math.min(1, v)) * 12)))

  return (
    <section id="human" ref={ref} aria-labelledby="human-title" className="relative scroll-mt-16 border-t border-line py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pt-12">
          <SectionTag index="01" label="Human" />
          <Reveal>
            <h2 id="human-title" className="mt-10 font-display text-4xl leading-[1.02] font-bold text-balance sm:text-6xl xl:text-7xl">
              Everything begins with <span className="text-outline">curiosity.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Before code, before circuits, before machines — there is a mind asking what if. Every frontier technology
              starts as a human signal.
            </p>
          </Reveal>

          <div className="mt-14 border-t border-line">
            <p className="flex items-center justify-between py-3 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              <span>Biological signals</span>
              <span className="text-signal">Scan: 04/04</span>
            </p>
            <ul>
              {SIGNALS.map((signal, i) => (
                <li key={signal.name}>
                  <Reveal delay={i * 0.08} y={12}>
                    <div
                      data-proximity
                      className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-t border-line py-4 sm:grid-cols-[2rem_9rem_1fr_auto]"
                    >
                      <span className="text-[10px] text-muted-foreground tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-xs tracking-[0.25em] uppercase transition-colors group-hover:text-signal">{signal.name}</span>
                      <svg aria-hidden="true" viewBox="0 0 120 24" className="hidden h-6 w-full sm:block" preserveAspectRatio="none">
                        <path d={signal.wave} className="proximity-line" strokeWidth="1" fill="none" />
                        <path
                          d={signal.wave}
                          stroke="var(--signal)"
                          strokeWidth="1.5"
                          fill="none"
                          strokeDasharray="14 400"
                          className="animate-trace"
                          style={{ animationDelay: `${i * -1.2}s` }}
                        />
                      </svg>
                      <span className="text-right text-xs text-signal">
                        <Counter to={signal.value} decimals={1} suffix="%" />
                        <span className="ml-3 hidden text-[10px] tracking-[0.2em] text-muted-foreground md:inline">DETECTED</span>
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative">
            <div className="mb-4 flex items-end justify-between text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              <span>
                Subject <span className="text-foreground">// Homo sapiens</span>
              </span>
              <span>
                Augmentation <span className="text-signal tabular-nums">{String(augmentation).padStart(2, '0')}%</span>
              </span>
            </div>
            <div className="clip-corner relative overflow-hidden border border-line bg-graphite">
              <div aria-hidden="true" className="bg-grid-fine absolute inset-0" />
              <motion.div style={{ y: imageY }} className="relative aspect-[1408/768]">
                <img
                  src={asset('/images/human-profile.png')}
                  alt="A minimal glowing biometric profile of a human head showing brain, skull and spine"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain"
                />
                <svg aria-hidden="true" viewBox="0 0 1408 768" className="absolute inset-0 h-full w-full" fill="none">
                  {OVERLAY_PATHS.map((d) => (
                    <motion.path
                      key={d}
                      d={d}
                      stroke="var(--signal)"
                      strokeWidth="2"
                      style={{ pathLength: draw, filter: 'drop-shadow(0 0 6px var(--signal))' }}
                    />
                  ))}
                  {OVERLAY_NODES.map(([cx, cy]) => (
                    <motion.g key={`${cx}-${cy}`} style={{ opacity: nodeOpacity }}>
                      <circle cx={cx} cy={cy} r="9" stroke="var(--signal)" strokeOpacity="0.6" />
                      <circle cx={cx} cy={cy} r="3" fill="var(--signal)" />
                    </motion.g>
                  ))}
                </svg>
              </motion.div>
              <div aria-hidden="true" className="scanlines absolute inset-0" />
              <div className="absolute top-4 left-4 text-[10px] tracking-[0.25em] text-signal uppercase">
                <ScrambleText text="Biometric profile // ready" />
              </div>
              <div className="absolute right-4 bottom-4 hidden text-right text-[10px] tracking-[0.25em] text-muted-foreground uppercase sm:block">
                <p>Neural density 86B</p>
                <p>
                Synapses 1.5 × 10<sup className="text-[0.75em]">14</sup>
              </p>
              </div>
            </div>
            <p className="mt-4 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              Fig. 01 — Digital circuitry begins to map the human form as you scroll.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
