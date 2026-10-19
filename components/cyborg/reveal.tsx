'use client'

import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

const GLYPHS = '01<>/\\|#%&*+=-_ABCDEFXYZ'

export function useScramble(text: string, trigger: boolean, duration = 900) {
  const [output, setOutput] = useState(text)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!trigger || reduced) {
      setOutput(text)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const settled = Math.floor(progress * text.length)
      let next = ''
      for (let i = 0; i < text.length; i++) {
        const char = text[i]
        next += i < settled || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
      setOutput(next)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, trigger, duration, reduced])

  return output
}

export function ScrambleText({
  text,
  className,
  duration,
  as: Tag = 'span',
}: {
  text: string
  className?: string
  duration?: number
  as?: 'span' | 'p' | 'h2' | 'h3'
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const output = useScramble(text, inView, duration)
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      <span aria-hidden="true">{output}</span>
    </Tag>
  )
}

export function Counter({
  to,
  decimals = 0,
  suffix = '',
  duration = 1800,
  className,
}: {
  to: number
  decimals?: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setValue(to)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(to * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, duration, reduced])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function SectionTag({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-4 text-xs tracking-[0.3em] text-signal uppercase', className)}>
      <span className="font-display text-sm font-bold text-foreground">{index}</span>
      <span aria-hidden="true">{'//'}</span>
      <span className="glitch" data-text={label}>
        {label}
      </span>
      <span aria-hidden="true" className="h-px w-16 bg-signal/40 sm:w-28" />
    </div>
  )
}
