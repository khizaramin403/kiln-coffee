import { CupScene } from '../components/three/Scenes'
import { Button } from '../components/ui/Controls'

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 text-center text-paper-50">
      <CupScene tilt={1} />
      <div className="pointer-events-none relative z-[2] px-5">
        <p className="h-display text-[34vw] leading-none sm:text-[15rem]">
          4<span className="italic text-accent">0</span>4
        </p>
        <p className="font-display text-3xl">This cup is empty.</p>
        <Button to="/" variant="light" className="pointer-events-auto mt-8">
          Back home
        </Button>
      </div>
    </section>
  )
}
