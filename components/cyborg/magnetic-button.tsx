'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type MagneticButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg'
  external?: boolean
  className?: string
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  external,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  const [pulseKey, setPulseKey] = useState(0)

  const onMove = (event: React.PointerEvent) => {
    if (reduced || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.28)
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.38)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const classes = cn(
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden clip-corner-sm font-mono uppercase tracking-[0.2em] transition-colors duration-300 select-none',
    size === 'lg' ? 'min-h-14 px-8 text-sm' : 'min-h-12 px-6 text-xs',
    variant === 'primary'
      ? 'bg-signal text-background hover:bg-ice'
      : 'border border-signal/40 bg-background/40 text-foreground backdrop-blur-sm hover:border-signal hover:text-signal',
    className,
  )

  const content = (
    <>
      <span aria-hidden="true" className="opacity-60">
        [
      </span>
      <span className="relative">{children}</span>
      <span aria-hidden="true" className="opacity-60">
        ]
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100',
          variant === 'primary' ? 'bg-white/50' : 'bg-signal/20',
        )}
      />
      {pulseKey > 0 && (
        <motion.span
          key={pulseKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </>
  )

  const handleClick = () => {
    setPulseKey((key) => key + 1)
    onClick?.()
  }

  return (
    <motion.div
      ref={ref}
      data-proximity
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.96 }}
    >
      {href ? (
        <a
          href={href}
          onClick={handleClick}
          className={classes}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
        </a>
      ) : (
        <button type="button" onClick={handleClick} className={classes}>
          {content}
        </button>
      )}
    </motion.div>
  )
}
