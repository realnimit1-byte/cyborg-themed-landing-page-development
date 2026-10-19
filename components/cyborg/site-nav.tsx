'use client'

import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { STAGES } from '@/lib/stages'
import { cn } from '@/lib/utils'

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['hero', ...STAGES.map((s) => s.id), 'terminal', 'final'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const stageIndex = STAGES.findIndex((s) => s.id === activeId)
  const readout =
    stageIndex >= 0
      ? `STAGE ${String(stageIndex + 1).padStart(2, '0')}/05 — ${STAGES[stageIndex].label}`
      : activeId === 'terminal' || activeId === 'final'
        ? 'STAGE 05/05 — Future'
        : 'STAGE 00/05 — Standby'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500',
        scrolled || open ? 'border-b border-line bg-background/70 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#hero" className="flex items-center gap-3 text-[11px] tracking-[0.25em] text-foreground uppercase sm:text-xs">
          <span aria-hidden="true" className="relative grid size-6 place-items-center border border-signal/60">
            <span className="size-1.5 bg-signal shadow-[0_0_8px_var(--signal)]" />
          </span>
          <span>
            Techfest <span className="text-signal">{'//'}</span> IIT Bombay
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {STAGES.map((stage, i) => (
            <li key={stage.id}>
              <a
                href={`#${stage.id}`}
                aria-current={activeId === stage.id ? 'true' : undefined}
                className={cn(
                  'group relative flex min-h-11 items-center gap-2 px-3 text-[11px] tracking-[0.25em] uppercase transition-colors',
                  activeId === stage.id ? 'text-signal' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className="text-[9px] opacity-60">{String(i + 1).padStart(2, '0')}</span>
                {stage.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 bottom-2 h-px origin-left bg-signal transition-transform duration-500',
                    activeId === stage.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden text-[10px] tracking-[0.25em] text-muted-foreground uppercase xl:inline">{readout}</span>
          <a
            href="#final"
            className="hidden min-h-10 items-center border border-signal/50 px-4 text-[11px] tracking-[0.3em] text-signal uppercase transition-colors hover:bg-signal hover:text-background sm:inline-flex"
          >
            [ Enter ]
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span
                className={cn(
                  'absolute left-0 h-px w-5 bg-foreground transition-transform',
                  open ? 'top-1.5 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-px w-5 bg-foreground transition-transform',
                  open ? 'top-1.5 -rotate-45' : 'top-3',
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <div className="relative h-px w-full bg-line" aria-hidden="true">
        <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-signal shadow-[0_0_10px_var(--signal)]" style={{ scaleX: progress }} />
        <div className="absolute inset-0 hidden justify-between px-[2px] md:flex">
          {['Human', 'Augment', 'Machine', 'Synthesis', 'Future'].map((label) => (
            <span key={label} className="relative">
              <span className="absolute -top-[3px] size-[7px] -translate-x-1/2 border border-signal/60 bg-background" />
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 bg-background/95 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.7, 0, 0.3, 1] }}
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
            <ul className="relative flex flex-col px-5 pt-8">
              {STAGES.map((stage, i) => (
                <li key={stage.id} className="border-b border-line">
                  <a
                    href={`#${stage.id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-16 items-center justify-between font-display text-2xl font-bold tracking-tight uppercase"
                  >
                    {stage.label}
                    <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
              <li className="pt-8">
                <a
                  href="#final"
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center justify-center bg-signal text-xs tracking-[0.3em] text-background uppercase clip-corner-sm"
                >
                  [ Enter ]
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
