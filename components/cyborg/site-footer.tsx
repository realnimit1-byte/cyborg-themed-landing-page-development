import { STAGES } from '@/lib/stages'

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 md:items-end">
        <div>
          <p className="text-xs tracking-[0.25em] uppercase">
            Techfest <span className="text-signal">{'//'}</span> IIT Bombay
          </p>
          <p className="mt-2 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">Theme: Cyborg — The Human–Machine Frontier</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
            {STAGES.map((stage) => (
              <li key={stage.id}>
                <a
                  href={`#${stage.id}`}
                  className="inline-flex min-h-11 items-center text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-signal"
                >
                  {stage.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-[10px] leading-relaxed tracking-[0.2em] text-muted-foreground uppercase md:text-right">
          <p>
            Concept &amp; Web Experience by <span className="text-foreground">Nimit</span>
          </p>
          <p>Campus Ambassador – Techfest, IIT Bombay 2026–27</p>
        </div>
      </div>
    </footer>
  )
}
