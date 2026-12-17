import { useState } from 'react'
import { PageHeader } from '../components/layout/Layout'
import { GlobeScene } from '../components/three/Scenes'
import { ImageReveal, ParallaxImg, Reveal, ScrollText } from '../components/ui/Motion'
import { img, origins, PH } from '../data/menu'

const steps = [
  ['01', 'Green beans', 'Bought direct, at fair prices.'],
  ['02', 'Sample roast', 'Cupped, scored, adjusted.'],
  ['03', 'Fire roast', '12kg drum, 10–14 minutes.'],
  ['04', 'Rest', '5 days before it hits the bar.'],
]

export default function Story() {
  const [active, setActive] = useState(0)
  return (
    <>
      <PageHeader eyebrow="Since 2016" title="A fire, a drum, and patience" italic={[1, 2]} />
      <section className="bg-paper-50 py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <ScrollText className="h-display text-4xl leading-tight sm:text-6xl" text="We started with a second-hand roaster in a railway arch. Today we roast for three cafés, but the rule hasn’t changed: taste every batch." />
          <div className="grid grid-cols-2 gap-4">
            <ParallaxImg src={img(PH.barista, 700)} className="aspect-[3/4] rounded-[28px]" />
            <ParallaxImg src={img(PH.beans, 700)} className="mt-14 aspect-[3/4] rounded-[28px]" amount={18} />
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-24 text-paper-50 sm:py-32">
        <div className="container-x">
          <h2 className="h-display text-6xl sm:text-7xl">
            From farm <span className="italic text-accent">to cup</span>
          </h2>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.08} className="rounded-[28px] border border-paper-100/10 p-7 transition duration-500 hover:-translate-y-2 hover:bg-white/5">
                <p className="font-display text-6xl text-accent/60">{n}</p>
                <p className="mt-10 font-display text-3xl">{t}</p>
                <p className="mt-1 text-paper-100/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-24 text-paper-50 sm:py-32">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 h-[420px] sm:h-[540px] lg:order-1">
            <GlobeScene points={origins} active={active} onSelect={setActive} />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow text-accent">Where we buy</p>
            <h2 className="h-display mt-4 text-6xl">Six origins</h2>
            <ul className="mt-8 divide-y divide-paper-100/10">
              {origins.map((o, i) => (
                <li key={o.name}>
                  <button onClick={() => setActive(i)} className={`flex w-full items-center justify-between py-4 text-left transition ${i === active ? 'text-accent' : 'text-paper-100/70 hover:text-paper-50'}`}>
                    <span className="font-display text-3xl">{o.name}</span>
                    <span className="text-sm">{o.note}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper-50 py-24">
        <div className="container-x grid grid-cols-2 gap-4 md:grid-cols-4">
          {[PH.cafe, PH.art, PH.croissant, PH.cafe2].map((p) => (
            <ImageReveal key={p} src={img(p, 600)} className="aspect-[3/4] rounded-[24px]" />
          ))}
        </div>
      </section>
    </>
  )
}
