'use client'

import { motion } from 'motion/react'
import { NeuralNetwork } from './neural-network'
import { Counter, Reveal, ScrambleText, SectionTag } from './reveal'

const METRICS = [
  { name: 'Compute', value: 1.82, decimals: 2, unit: ' EF', level: 0.91, bars: [3, 5, 4, 7, 6, 8, 9, 7, 9, 10] },
  { name: 'Perception', value: 99.1, decimals: 1, unit: '%', level: 0.99, bars: [6, 7, 7, 8, 8, 9, 9, 9, 10, 10] },
  { name: 'Autonomy', value: 4, decimals: 0, unit: ' / L5', level: 0.8, bars: [1, 2, 2, 3, 4, 4, 5, 6, 7, 8] },
  { name: 'Precision', value: 0.003, decimals: 3, unit: ' MM', level: 0.97, bars: [9, 8, 9, 9, 10, 9, 10, 10, 9, 10] },
  { name: 'Adaptation', value: 87.4, decimals: 1, unit: '%', level: 0.87, bars: [2, 4, 3, 5, 6, 5, 7, 8, 8, 9] },
]

export function MachineSection() {
  return (
    <section id="machine" aria-labelledby="machine-title" className="relative scroll-mt-16 border-t border-line bg-graphite/40 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <SectionTag index="03" label="Machine" />
        <h2 id="machine-title" className="mt-10 font-display text-[clamp(2.5rem,9vw,9rem)] leading-[0.9] font-bold">
          <Reveal>
            <span className="block">Intelligence.</span>
          </Reveal>
          <Reveal delay={0.12}>
            <span className="block text-signal glow-signal">Redefined.</span>
          </Reveal>
        </h2>

        <div className="mt-16 grid gap-px border border-line bg-line lg:grid-cols-12">
          <div className="relative bg-background lg:col-span-8">
            <div className="flex items-center justify-between border-b border-line px-5 py-3 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              <ScrambleText text="Net.topology // live" className="text-signal" />
              <span className="hidden sm:inline">5 layers · 30 nodes · move cursor to perturb</span>
              <span className="sm:hidden">Tap to perturb</span>
            </div>
            <div className="relative aspect-[4/5] sm:aspect-[16/10]">
              <div aria-hidden="true" className="bg-grid-fine absolute inset-0" />
              <NeuralNetwork className="absolute inset-0 h-full w-full touch-pan-y" />
              <div aria-hidden="true" className="pointer-events-none absolute bottom-4 left-5 flex gap-6 text-[9px] tracking-[0.25em] text-muted-foreground uppercase">
                <span>Input</span>
                <span className="text-signal">→</span>
                <span>Hidden ×3</span>
                <span className="text-signal">→</span>
                <span>Output</span>
              </div>
            </div>
          </div>

          <div className="bg-background lg:col-span-4">
            <div className="flex items-center justify-between border-b border-line px-5 py-3 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              <span>System metrics</span>
              <span className="flex items-center gap-2 text-signal">
                <span className="size-1.5 animate-pulse bg-signal" /> Nominal
              </span>
            </div>
            <ul>
              {METRICS.map((metric, i) => (
                <li key={metric.name} data-proximity className="border-b border-line px-5 py-5 last:border-b-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="proximity-text text-[10px] tracking-[0.3em] uppercase">
                      {String(i + 1).padStart(2, '0')} {metric.name}
                    </span>
                    <span className="font-display text-xl font-bold text-foreground sm:text-2xl">
                      <Counter to={metric.value} decimals={metric.decimals} suffix={metric.unit} />
                    </span>
                  </div>
                  <div className="mt-3 flex items-end gap-4">
                    <div className="relative h-1 flex-1 bg-line">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-signal shadow-[0_0_8px_var(--signal)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.level * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <div aria-hidden="true" className="flex h-6 items-end gap-[2px]">
                      {metric.bars.map((h, j) => (
                        <motion.span
                          key={j}
                          className="w-[3px] bg-signal/70"
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h * 10}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.3 + j * 0.04 }}
                        />
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
