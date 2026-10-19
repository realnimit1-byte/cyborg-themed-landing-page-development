import { cn } from '@/lib/utils'

const PATHS = [
  'M0 120 H140 L180 160 H320 L350 130 H460',
  'M0 300 H90 L130 260 H260 L300 300 H420',
  'M0 470 H200 L240 510 H380',
  'M1200 90 H1060 L1020 130 H880 L850 100 H760',
  'M1200 330 H1080 L1040 370 H930 L900 340 H800',
  'M1200 540 H1010 L970 500 H840',
  'M520 0 V60 L560 100 V140',
  'M690 800 V720 L650 680 V620',
]

const NODES = [
  [460, 130],
  [420, 300],
  [380, 510],
  [760, 100],
  [800, 340],
  [840, 500],
  [560, 140],
  [650, 620],
]

export function CircuitTraces({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      fill="none"
    >
      {PATHS.map((d, i) => (
        <g key={d}>
          <path d={d} data-proximity className="proximity-line" strokeWidth="1" />
          <path
            d={d}
            stroke="var(--signal)"
            strokeWidth="1.5"
            strokeDasharray="18 382"
            className="animate-trace"
            style={{ animationDelay: `${i * -0.8}s`, opacity: 0.8 }}
          />
        </g>
      ))}
      {NODES.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="5" stroke="var(--signal)" strokeOpacity="0.5" />
          <circle cx={cx} cy={cy} r="1.5" fill="var(--signal)" />
        </g>
      ))}
    </svg>
  )
}
