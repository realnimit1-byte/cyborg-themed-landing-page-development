import { AugmentSection } from '@/components/cyborg/augment-section'
import { BootSequence } from '@/components/cyborg/boot-sequence'
import { Cursor } from '@/components/cyborg/cursor'
import { FinalSection } from '@/components/cyborg/final-section'
import { Hero } from '@/components/cyborg/hero'
import { HumanSection } from '@/components/cyborg/human-section'
import { MachineSection } from '@/components/cyborg/machine-section'
import { ProximityField } from '@/components/cyborg/proximity-field'
import { SiteFooter } from '@/components/cyborg/site-footer'
import { SiteNav } from '@/components/cyborg/site-nav'
import { SynthesisSection } from '@/components/cyborg/synthesis-section'
import { TechfestSection } from '@/components/cyborg/techfest-section'
import { TerminalSection } from '@/components/cyborg/terminal-section'

export default function Page() {
  return (
    <>
      <BootSequence />
      <Cursor />
      <ProximityField />
      <SiteNav />
      <main>
        <Hero />
        <HumanSection />
        <AugmentSection />
        <MachineSection />
        <SynthesisSection />
        <TechfestSection />
        <TerminalSection />
        <FinalSection />
      </main>
      <SiteFooter />
    </>
  )
}
