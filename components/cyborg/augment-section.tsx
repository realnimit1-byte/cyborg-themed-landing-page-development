'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Reveal, SectionTag, useScramble } from './reveal'

const FIELDS = [
  {
    code: 'AI-01',
    title: 'Artificial Intelligence',
    body: 'Systems that learn, reason and create alongside us — from language to vision to discovery.',
    stat: '1e25 FLOP',
  },
  {
    code: 'RB-02',
    title: 'Robotics',
    body: 'Machines that move, grip and navigate the physical world with human-like dexterity.',
    stat: '42 DOF',
  },
  {
    code: 'BT-03',
    title: 'Biotechnology',
    body: 'Editing, engineering and extending biology itself — the body as programmable matter.',
    stat: '3.2 GBP',
  },
  {
    code: 'CS-04',
    title: 'Cybersecurity',
    body: 'Defending the boundary between human trust and machine networks at planetary scale.',
    stat: '256-BIT',
  },
  {
    code: 'QT-05',
    title: 'Quantum Technology',
    body: 'Computation beyond binary — superposition and entanglement as engineering materials.',
    stat: '1,121 QB',
  },
  {
    code: 'ST-06',
    title: 'Space Technology',
    body: 'Extending human presence past the atmosphere, guided by autonomous machine systems.',
    stat: '384,400 KM',
  },
]

function FieldCard({ field, index }: { field: (typeof FIELDS)[number]; index: number }) {
  const [active, setActive] = useState(false)
  const title = useScramble(field.title, active, 500)

  return (
    <Reveal delay={(index % 3) * 0.08}>
      <article
        tabIndex={0}
        data-cursor="active"
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className={cn(
          'group relative flex h-full min-h-72 flex-col justify-between overflow-hidden bg-background p-6 transition-colors duration-500 outline-none sm:p-8',
          active && 'bg-graphite',
        )}
      >
        <div aria-hidden="true" className={cn('bg-grid-fine absolute inset-0 opacity-0 transition-opacity duration-500', active && 'opacity-100')} />
        {active && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-signal/20 to-transparent"
            initial={{ top: '-20%' }}
            animate={{ top: '110%' }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          >
            <div className="absolute inset-x-0 top-1/2 h-px bg-signal shadow-[0_0_12px_var(--signal)]" />
          </motion.div>
        )}

        <div className="relative flex items-start justify-between text-[10px] tracking-[0.3em] uppercase">
          <span className={cn('transition-colors', active ? 'text-signal' : 'text-muted-foreground')}>{field.code}</span>
          <span aria-hidden="true" className={cn('size-2 border transition-all duration-500', active ? 'rotate-45 border-signal bg-signal' : 'border-muted-foreground')} />
        </div>

        <div className="relative">
          <h3 className="font-display text-xl leading-tight font-bold uppercase sm:text-2xl" aria-label={field.title}>
            <span aria-hidden="true">{title}</span>
          </h3>
          <div
            className={cn(
              'grid transition-[grid-template-rows,opacity] duration-500 ease-out',
              active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100',
            )}
          >
            <div className="overflow-hidden">
              <p className="pt-4 text-sm leading-relaxed text-muted-foreground">{field.body}</p>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-[10px] tracking-[0.25em] uppercase">
                <span className="text-muted-foreground">Data</span>
                <span className="text-signal">{field.stat}</span>
              </div>
            </div>
          </div>
        </div>

        <span aria-hidden="true" className={cn('absolute right-0 bottom-0 size-4 border-r border-b transition-colors', active ? 'border-signal' : 'border-transparent')} />
        <span aria-hidden="true" className={cn('absolute top-0 left-0 size-4 border-t border-l transition-colors', active ? 'border-signal' : 'border-transparent')} />
      </article>
    </Reveal>
  )
}

export function AugmentSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-40, 80])
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.4], ['0%', '100%'])

  return (
    <section id="augment" ref={ref} aria-labelledby="augment-title" className="relative scroll-mt-16 overflow-hidden border-t border-line py-24 sm:py-32 lg:py-40">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        style={{ rotate: ringRotate }}
        className="pointer-events-none absolute -top-40 -right-40 size-[520px] opacity-40 sm:size-[720px]"
        fill="none"
      >
        <circle cx="200" cy="200" r="190" stroke="var(--line)" />
        <circle cx="200" cy="200" r="150" stroke="var(--signal-dim)" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="110" stroke="var(--line)" />
        <circle cx="200" cy="200" r="70" stroke="var(--signal-dim)" strokeDasharray="40 20" />
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="200"
            y1="10"
            x2="200"
            y2={i % 6 === 0 ? 34 : 22}
            stroke="var(--signal-dim)"
            transform={`rotate(${i * 15} 200 200)`}
          />
        ))}
      </motion.svg>

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionTag index="02" label="Augmentation" />
            <Reveal>
              <h2 id="augment-title" className="mt-10 font-display text-4xl leading-[1.02] font-bold text-balance sm:text-6xl xl:text-7xl">
                We built tools.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-4xl font-display text-2xl leading-tight font-bold text-balance text-muted-foreground sm:text-4xl xl:text-5xl">
                Then tools began expanding what <span className="text-signal">we could become.</span>
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4">
            <dl className="grid grid-cols-2 gap-px border border-line bg-line text-[10px] tracking-[0.25em] uppercase">
              {[
                ['Interface', 'Neural'],
                ['Integration', 'Partial'],
                ['Modules', '06'],
                ['Phase', 'Merge'],
              ].map(([k, v]) => (
                <div key={k} className="bg-background p-4">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="mt-1 text-sm text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 flex items-center gap-4 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
          <span>Augmentation modules</span>
          <div className="relative h-px flex-1 bg-line">
            <motion.div style={{ width: lineWidth }} className="absolute inset-y-0 left-0 bg-signal shadow-[0_0_8px_var(--signal)]" />
          </div>
          <span className="text-signal">Hover to scan</span>
        </div>

        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {FIELDS.map((field, i) => (
            <FieldCard key={field.code} field={field} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
