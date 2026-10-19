'use client'

import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { triggerSystemGlitch } from '@/lib/boot-store'
import { cn } from '@/lib/utils'
import { Reveal, SectionTag } from './reveal'

type Line = { id: number; text: string; tone?: 'signal' | 'muted' | 'pulse' | 'input' }

type Command = {
  id: string
  label: string
  lines: string[]
  target?: string
  glitch?: boolean
}

const COMMANDS: Command[] = [
  {
    id: 'initialize',
    label: 'INITIALIZE TECHFEST',
    lines: ['Loading festival kernel...', 'Mounting /competitions /workshops /exhibitions', 'Techfest 2026–27 initialized.', 'Routing to TECHFEST ecosystem →'],
    target: 'techfest',
  },
  {
    id: 'explore',
    label: 'EXPLORE INNOVATION',
    lines: ['Indexing augmentation modules...', 'AI · Robotics · Biotech · Cyber · Quantum · Space', '06 modules found.', 'Routing to AUGMENTATION →'],
    target: 'augment',
  },
  {
    id: 'access',
    label: 'ACCESS FUTURE',
    lines: ['Requesting clearance...', 'Biometric signature: HUMAN', 'Clearance: GRANTED', 'Opening the frontier →'],
    target: 'final',
  },
  {
    id: 'run',
    label: 'RUN HUMAN_MACHINE.exe',
    lines: ['Executing HUMAN_MACHINE.exe', 'WARNING: identity boundary dissolving', 'Merging biological + synthetic layers...', 'Process complete. You are both.'],
    glitch: true,
  },
]

const ALIASES: Record<string, string> = {
  'initialize techfest': 'initialize',
  initialize: 'initialize',
  'explore innovation': 'explore',
  explore: 'explore',
  'access future': 'access',
  access: 'access',
  'run human_machine.exe': 'run',
  'human_machine.exe': 'run',
  run: 'run',
}

const INTRO: Line[] = [
  { id: 0, text: 'TECHFEST NEURAL TERMINAL v26.27', tone: 'signal' },
  { id: 1, text: 'Select a command or type "help".', tone: 'muted' },
]

export function TerminalSection() {
  const [lines, setLines] = useState<Line[]>(INTRO)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState<number | null>(null)
  const [value, setValue] = useState('')
  const idRef = useRef(INTRO.length)
  const logRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [lines])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const push = (text: string, tone?: Line['tone']) => {
    setLines((prev) => [...prev.slice(-40), { id: idRef.current++, text, tone }])
  }

  const run = (command: Command) => {
    if (busy) return
    setBusy(true)
    push(`> ${command.label}`, 'input')
    setProgress(0)
    if (command.glitch) triggerSystemGlitch()

    command.lines.forEach((text, i) => {
      timers.current.push(
        window.setTimeout(() => {
          push(text, i === command.lines.length - 1 ? (command.glitch ? 'pulse' : 'signal') : undefined)
          setProgress(Math.round(((i + 1) / command.lines.length) * 100))
        }, 320 * (i + 1)),
      )
    })

    timers.current.push(
      window.setTimeout(() => {
        setBusy(false)
        setProgress(null)
        if (command.glitch) triggerSystemGlitch()
        if (command.target) document.getElementById(command.target)?.scrollIntoView({ behavior: 'smooth' })
      }, 320 * (command.lines.length + 1) + 200),
    )
  }

  const submit = () => {
    const input = value.trim().toLowerCase().replace(/^>\s*/, '')
    setValue('')
    if (!input) return
    if (input === 'help') {
      push(`> help`, 'input')
      push('Available: ' + COMMANDS.map((c) => c.label).join(' · ') + ' · CLEAR', 'muted')
      return
    }
    if (input === 'clear') {
      setLines(INTRO)
      return
    }
    const match = COMMANDS.find((c) => c.id === ALIASES[input])
    if (match) run(match)
    else {
      push(`> ${input}`, 'input')
      push(`Command not recognized: "${input}". Type "help".`, 'pulse')
    }
  }

  return (
    <section id="terminal" aria-labelledby="terminal-title" className="relative scroll-mt-16 border-t border-line bg-graphite/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionTag index="05" label="Terminal" />
          <Reveal>
            <h2 id="terminal-title" className="mt-10 font-display text-3xl leading-[1.05] font-bold sm:text-5xl">
              Techfest neural terminal
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Interface directly with the festival. Execute a command to navigate the frontier — or type your own.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="clip-corner border border-line bg-background">
            <div className="flex items-center justify-between border-b border-line px-4 py-3 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              <span className="flex items-center gap-2">
                <span className="size-2 bg-pulse" />
                <span className="size-2 bg-ice/60" />
                <span className="size-2 bg-signal" />
                <span className="ml-3">tf://neural-terminal</span>
              </span>
              <span className={busy ? 'text-signal' : ''}>{busy ? 'Executing' : 'Ready'}</span>
            </div>

            <div className="grid md:grid-cols-[minmax(0,15rem)_1fr]">
              <div className="flex flex-col divide-y divide-line border-b border-line md:border-r md:border-b-0">
                {COMMANDS.map((command) => (
                  <button
                    key={command.id}
                    type="button"
                    disabled={busy}
                    onClick={() => run(command)}
                    className="group flex min-h-14 items-center gap-3 px-4 text-left text-[11px] tracking-[0.15em] uppercase transition-colors hover:bg-graphite hover:text-signal disabled:opacity-40"
                  >
                    <span className="text-signal transition-transform group-hover:translate-x-1">{'>'}</span>
                    {command.label}
                  </button>
                ))}
              </div>

              <div className="flex min-h-80 flex-col">
                <div ref={logRef} role="log" aria-live="polite" className="h-72 flex-1 overflow-y-auto p-4 text-xs leading-relaxed sm:text-sm">
                  {lines.map((line) => (
                    <motion.p
                      key={line.id}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        'break-words',
                        line.tone === 'signal' && 'text-signal',
                        line.tone === 'muted' && 'text-muted-foreground',
                        line.tone === 'pulse' && 'text-pulse',
                        line.tone === 'input' && 'mt-3 text-foreground',
                        !line.tone && 'text-ice/80',
                      )}
                    >
                      {line.text}
                    </motion.p>
                  ))}
                  {progress !== null && (
                    <p className="mt-2 text-signal tabular-nums" aria-hidden="true">
                      [{'█'.repeat(Math.round(progress / 5)).padEnd(20, '░')}] {progress}%
                    </p>
                  )}
                </div>

                <form
                  className="flex items-center gap-3 border-t border-line px-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                    submit()
                  }}
                >
                  <label htmlFor="terminal-input" className="text-signal">
                    <span aria-hidden="true">{'>'}</span>
                    <span className="sr-only">Terminal command</span>
                  </label>
                  <input
                    id="terminal-input"
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault()
                    }}
                    disabled={busy}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="type a command…"
                    className="min-h-12 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
                  />
                  <button type="submit" disabled={busy} className="min-h-11 px-2 text-[10px] tracking-[0.3em] text-signal uppercase disabled:opacity-40">
                    Exec
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
