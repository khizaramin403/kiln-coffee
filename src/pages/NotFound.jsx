import { TurningLatte } from '../components/RealKiln'
import { Button } from '../components/ui/Controls'

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 text-center text-paper-50">
      <TurningLatte speed={14} className="pointer-events-none absolute left-1/2 top-1/2 w-[160vw] max-w-[1000px] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:w-[80vw]" />
      <div className="pointer-events-none relative z-[2] px-5">
        <p className="h-display text-[34vw] leading-none sm:text-[15rem]">
          4<span className="italic text-accent">0</span>4
        </p>
        <p className="font-display text-3xl">Nothing here but foam.</p>
        <Button to="/" variant="light" className="pointer-events-auto mt-8">
          Back home
        </Button>
      </div>
    </section>
  )
}
