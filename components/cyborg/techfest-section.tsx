'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Reveal, ScrambleText } from './reveal'

const PANELS = [
  { title: 'Competitions', code: 'CMP', body: 'Robotics arenas, coding battles and engineering showdowns where the sharpest minds go head to head.', tag: 'Compete' },
  { title: 'Technology', code: 'TEC', body: 'Hands-on encounters with the systems redefining how we live — from autonomous machines to immersive tech.', tag: 'Experience' },
  { title: 'Innovation', code: 'INV', body: 'Startups, prototypes and bold ideas pitched by the builders turning research into reality.', tag: 'Build' },
  { title: 'Workshops', code: 'WRK', body: 'Learn directly from practitioners — AI, robotics, drones, design and more, from first principles to deployment.', tag: 'Learn' },
  { title: 'Exhibitions', code: 'EXH', body: 'A gallery of the future: international robots, research showcases and installations you can step inside.', tag: 'Explore' },
  { title: 'Lectures', code: 'LEC', body: 'Talks from scientists, founders and visionaries mapping the next decade of human progress.', tag: 'Listen' },
  { title: 'Challenges', code: 'CHL', body: 'Open problems, hackathons and real-world briefs that reward curiosity under pressure.', tag: 'Solve' },
]

export function TechfestSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="techfest" aria-labelledby="techfest-title" className="relative scroll-mt-16 overflow-hidden border-t border-line py-24 sm:py-32 lg:py-40">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="max-w-5xl">
          <Reveal>
            <p className="font-display text-2xl leading-tight font-bold text-balance text-muted-foreground sm:text-4xl lg:text-5xl">
              This future isn&apos;t science fiction.
            </p>
          </Reveal>
          <Reveal delay={0.6}>
            <p className="mt-3 font-display text-2xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
              It is <span className="text-signal glow-signal">being built.</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 id="techfest-title" className="font-display text-[clamp(3rem,13vw,12rem)] leading-[0.85] font-bold">
              <span className="block">Techfest</span>
              <span className="mt-2 flex flex-wrap items-baseline gap-x-6 text-[0.38em] leading-none">
                <span className="text-outline">IIT Bombay</span>
                <span className="text-signal">2026–27</span>
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              A celebration of technology, engineering, scientific curiosity and the ideas shaping tomorrow.
            </p>
            <p className="mt-6 text-[10px] tracking-[0.3em] text-signal uppercase">
              <ScrambleText text="Asia's largest science & technology festival" />
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex items-center justify-between text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
          <span>Ecosystem // 07 channels</span>
          <span className="text-signal tabular-nums">
            {String(active + 1).padStart(2, '0')} / {String(PANELS.length).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-px border border-line bg-line lg:h-[30rem] lg:flex-row">
          {PANELS.map((panel, i) => {
            const isActive = active === i
            return (
              <div
                key={panel.code}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(i)}
                className={cn(
                  'relative overflow-hidden bg-background transition-[flex-grow,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  isActive ? 'bg-graphite lg:flex-[5]' : 'lg:flex-1',
                )}
              >
                {isActive && <div aria-hidden="true" className="bg-grid-fine absolute inset-0" />}
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`panel-${panel.code}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    'relative flex min-h-16 w-full items-center justify-between gap-4 px-5 text-left lg:h-full lg:min-h-0 lg:flex-col lg:items-start lg:justify-between lg:py-6',
                    isActive ? 'text-signal' : 'text-foreground hover:text-signal',
                  )}
                >
                  <span className="text-[10px] tracking-[0.3em] text-muted-foreground">
                    {String(i + 1).padStart(2, '0')} / {panel.code}
                  </span>
                  <span
                    className={cn(
                      'font-display text-lg font-bold tracking-tight whitespace-nowrap uppercase transition-[font-size,color] duration-500 sm:text-xl',
                      !isActive && 'lg:rotate-180 lg:[writing-mode:vertical-rl]',
                      isActive && 'lg:text-4xl xl:text-5xl',
                    )}
                  >
                    {panel.title}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      id={`panel-${panel.code}`}
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="relative overflow-hidden lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-16 lg:!h-auto"
                    >
                      <div className="px-5 pb-6 lg:max-w-md lg:pb-0">
                        <p className="text-sm leading-relaxed text-muted-foreground">{panel.body}</p>
                        <p className="mt-4 inline-flex items-center gap-2 border border-signal/40 px-3 py-1 text-[10px] tracking-[0.3em] text-signal uppercase">
                          <span className="size-1 bg-signal" /> {panel.tag}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {isActive && (
                  <motion.span
                    layoutId="panel-indicator"
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-px w-full bg-signal shadow-[0_0_10px_var(--signal)] lg:h-full lg:w-px"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
