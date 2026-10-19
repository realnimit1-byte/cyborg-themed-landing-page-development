'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { completeBoot } from '@/lib/boot-store'

const LINES = [
  'SYSTEM INITIALIZING...',
  'NEURAL INTERFACE: ONLINE',
  'HUMAN SIGNAL: DETECTED',
  'SYNCHRONIZING...',
  'ACCESS GRANTED',
]
const FINAL = 'WELCOME TO THE HUMAN–MACHINE FRONTIER'
const STEP = 380

export function BootSequence() {
  const [visible, setVisible] = useState(true)
  const [step, setStep] = useState(0)

  const finish = useCallback(() => {
    setVisible(false)
    completeBoot()
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || sessionStorage.getItem('cyborg-booted')) {
      finish()
      return
    }
    sessionStorage.setItem('cyborg-booted', '1')
    document.documentElement.style.overflow = 'hidden'
    const timers = LINES.map((_, i) => window.setTimeout(() => setStep(i + 1), STEP * (i + 1)))
    timers.push(window.setTimeout(() => setStep(LINES.length + 1), STEP * (LINES.length + 1)))
    timers.push(window.setTimeout(finish, STEP * (LINES.length + 1) + 1300))
    return () => timers.forEach(clearTimeout)
  }, [finish])

  useEffect(() => {
    if (!visible) document.documentElement.style.overflow = ''
  }, [visible])

  const progress = Math.min(100, Math.round((step / (LINES.length + 1)) * 100))

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot"
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-background p-6 sm:p-10"
          exit={{ clipPath: 'inset(50% 0 50% 0)', opacity: 0 }}
          initial={{ clipPath: 'inset(0% 0 0% 0)' }}
          transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
        >
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
          <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0" />

          <div className="relative flex items-center justify-between text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:text-xs">
            <span>TECHFEST // IIT BOMBAY</span>
            <span>BOOT.SEQ v26.27</span>
          </div>

          <div className="relative mx-auto w-full max-w-3xl">
            <ul className="space-y-2 text-xs tracking-[0.2em] sm:text-sm">
              {LINES.slice(0, step).map((line, i) => (
                <motion.li
                  key={line}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4"
                >
                  <span className="text-muted-foreground tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className={i === LINES.length - 1 ? 'text-signal glow-signal' : 'text-ice'}>{line}</span>
                  <span className="ml-auto text-[10px] text-signal/70">OK</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 min-h-24 sm:min-h-32">
              {step > LINES.length && (
                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.6em' }}
                  animate={{ opacity: 1, letterSpacing: '0.04em' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-xl leading-tight font-bold text-balance text-foreground sm:text-4xl"
                >
                  {FINAL}
                </motion.p>
              )}
            </div>

            <div className="mt-8">
              <div className="mb-2 flex justify-between text-[10px] tracking-[0.3em] text-muted-foreground">
                <span>SYNC</span>
                <span className="tabular-nums">{progress}%</span>
              </div>
              <div className="h-px w-full bg-line">
                <motion.div
                  className="h-px bg-signal shadow-[0_0_12px_var(--signal)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground">
              HUMAN–MACHINE FRONTIER<span className="animate-blink">_</span>
            </span>
            <button
              type="button"
              onClick={finish}
              className="min-h-11 border border-line px-4 text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:border-signal hover:text-signal"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
