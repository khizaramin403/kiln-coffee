import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock, Flame, MapPin, Plus, Sprout, Coffee } from 'lucide-react'
import { HeroScene, BeanRainScene, MenuModelScene, GlobeScene, CupScene } from '../components/three/Scenes'
import { Button, Tabs } from '../components/ui/Controls'
import { CountUp, Magnetic, Reveal, SplitText, TiltCard, VelocityMarquee } from '../components/ui/Motion'
import { BagArt } from '../components/layout/Layout'
import { beans, CATEGORIES, img, menu, origins, PH } from '../data/menu'
import { money, useApp } from '../context/AppContext'

const ease = [0.22, 1, 0.36, 1]

export default function Home() {
  return (
    <>
      <Hero />
      <Strip />
      <MenuPreview />
      <Craft />
      <ShopTeaser />
      <Origins />
      <ReserveTeaser />
      <CTA />
    </>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const o1 = useTransform(scrollYProgress, [0, 0.35], [1, 0])
  const y1 = useTransform(scrollYProgress, [0, 0.4], ['0%', '-25%'])
  const o2 = useTransform(scrollYProgress, [0.45, 0.65], [0, 1])
  const y2 = useTransform(scrollYProgress, [0.45, 0.7], [50, 0])
  return (
    <section ref={ref} className="relative h-[210vh] bg-ink-950">
      <div className="grain sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_55%,#3b281d_0%,#1b120d_45%,#120b08_80%)]" />
        <div className="absolute inset-0">
          <HeroScene progress={scrollYProgress} />
        </div>
        <motion.div style={{ opacity: o1, y: y1 }} className="container-x pointer-events-none relative z-[2] flex h-full flex-col justify-center pt-20 text-paper-50 max-md:justify-start max-md:pt-32">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="eyebrow text-accent">
            Small batch roasters · London
          </motion.p>
          <h1 className="h-display mt-5 max-w-2xl text-[17vw] sm:text-8xl lg:text-[8.5rem]">
            {['Roasted', 'by', 'fire.'].map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.06em] align-top">
                <motion.span className={`inline-block ${i === 2 ? 'italic text-accent' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.1, ease }}>
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-5 max-w-sm text-paper-100/70 max-sm:hidden">
            Specialty coffee, fresh pastries and a quiet table. Every day from 7am.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="pointer-events-auto mt-8 flex flex-wrap gap-3 max-md:absolute max-md:bottom-10 max-md:left-5 max-md:right-5">
            <Magnetic>
              <Button to="/menu" variant="light" size="lg" icon={<ArrowUpRight size={18} />}>
                Order ahead
              </Button>
            </Magnetic>
            <Button to="/reserve" variant="outline-light" size="lg">
              Book a table
            </Button>
          </motion.div>
        </motion.div>
        <motion.div style={{ opacity: o2, y: y2 }} className="container-x pointer-events-none absolute inset-x-0 bottom-[14vh] z-[2] text-paper-50">
          <p className="h-display max-w-md text-5xl sm:text-7xl">
            Latte art, <span className="italic text-accent">every cup.</span>
          </p>
        </motion.div>
        <div className="absolute bottom-8 right-8 z-[2] hidden items-center gap-6 text-xs text-paper-200/60 lg:flex">
          <span className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-soft" /> Open now
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} /> 3 locations
          </span>
        </div>
      </div>
    </section>
  )
}

function Strip() {
  return (
    <section className="bg-accent py-5 text-ink-950">
      <VelocityMarquee baseVelocity={-1.5}>
        {['Espresso', 'Pour over', 'Cold brew', 'Matcha', 'Croissants', 'Single origin'].map((w) => (
          <span key={w} className="flex items-center gap-8 pr-8 font-display text-4xl italic sm:text-5xl">
            {w} <Coffee size={26} />
          </span>
        ))}
      </VelocityMarquee>
    </section>
  )
}

function Head({ eyebrow, title, italic, dark, cta, to }) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h2 className={`h-display mt-4 text-6xl sm:text-7xl ${dark ? 'text-paper-50' : ''}`}>
          <SplitText text={title} italic={italic} />
        </h2>
      </div>
      {cta && (
        <Button to={to} variant={dark ? 'outline-light' : 'outline'} icon={<ArrowRight size={16} />}>
          {cta}
        </Button>
      )}
    </div>
  )
}

function MenuPreview() {
  const [cat, setCat] = useState('hot')
  const { addToCart } = useApp()
  const model = CATEGORIES.find((c) => c.id === cat).model
  const items = menu.filter((m) => m.cat === cat).slice(0, 3)
  return (
    <section className="bg-paper-50 py-24 sm:py-32">
      <div className="container-x">
        <Head eyebrow="On the bar" title="Today's menu" italic={[1]} cta="Full menu" to="/menu" />
        <div className="mt-8 overflow-x-auto no-scrollbar">
          <Tabs tabs={CATEGORIES.map((c) => ({ value: c.id, label: c.label }))} value={cat} onChange={setCat} />
        </div>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <div className="relative h-[380px] overflow-hidden rounded-[32px] bg-ink-950 sm:h-[480px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#5a3e2e,#120b08_70%)]" />
            <MenuModelScene model={model} />
            <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs text-paper-50">Move your cursor to tilt</span>
          </div>
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {items.map((m, i) => (
                <motion.div key={m.id} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.5, delay: i * 0.06, ease }} className="group flex items-center gap-4 rounded-3xl bg-white p-3 ring-1 ring-ink-900/5">
                  <img src={img(m.img, 300)} alt={m.name} className="size-20 rounded-2xl object-cover sm:size-24" loading="lazy" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-2xl">{m.name}</p>
                    <p className="truncate text-sm text-ink-600">{m.desc}</p>
                  </div>
                  <p className="font-semibold">{money(m.price)}</p>
                  <button
                    onClick={() => addToCart({ id: m.id, name: m.name, price: m.price, img: img(m.img, 200), options: { size: 'Small' } }, 1, { open: false })}
                    aria-label={`Add ${m.name}`}
                    className="mr-1 grid size-11 shrink-0 place-items-center rounded-full bg-ink-900 text-paper-50 transition group-hover:bg-accent"
                  >
                    <Plus size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function Craft() {
  const steps = [
    { icon: Sprout, t: 'Source', d: 'Direct from 14 farms.' },
    { icon: Flame, t: 'Roast', d: '12kg batches, every morning.' },
    { icon: Coffee, t: 'Brew', d: 'Dialled in, every shift.' },
  ]
  return (
    <section className="grain relative overflow-hidden bg-ink-900 py-28 text-paper-50 sm:py-40">
      <BeanRainScene />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#1b120d_75%)]" />
      <div className="container-x pointer-events-none relative z-[2] text-center">
        <p className="eyebrow justify-center text-accent">The craft</p>
        <h2 className="h-display mx-auto mt-5 max-w-4xl text-6xl sm:text-8xl">
          <SplitText text="Small batch. Big flavour." italic={[2, 3]} />
        </h2>
        <div className="mx-auto mt-16 grid max-w-4xl gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1} className="glass rounded-3xl p-7 text-left">
              <s.icon className="text-accent" size={26} />
              <p className="mt-8 font-display text-4xl">{s.t}</p>
              <p className="mt-1 text-paper-100/65">{s.d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-16 flex max-w-3xl flex-wrap justify-center gap-x-14 gap-y-6">
          {[
            [14, '', 'Partner farms'],
            [38, 'k', 'Cups a month'],
            [4.9, '', 'Google rating', 1],
          ].map(([n, s, l, d]) => (
            <div key={l}>
              <p className="font-display text-6xl text-accent">
                <CountUp to={n} suffix={s} decimals={d || 0} />
              </p>
              <p className="text-sm text-paper-100/60">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ShopTeaser() {
  return (
    <section className="bg-paper-100 py-24 sm:py-32">
      <div className="container-x">
        <Head eyebrow="Take it home" title="Fresh beans, shipped weekly" italic={[1]} cta="Shop all beans" to="/shop" />
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
          {beans.slice(0, 4).map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08} className="w-[70vw] shrink-0 snap-start sm:w-auto">
              <TiltCard className="rounded-[28px]" max={8}>
                <Link to={`/shop/${b.id}`} className="group block rounded-[28px] bg-white p-5 ring-1 ring-ink-900/5">
                  <div className="grid aspect-square place-items-center rounded-3xl" style={{ background: `radial-gradient(circle at 50% 40%, ${b.color}55, #f4ebdf 70%)` }}>
                    <BagArt p={b} className="h-[78%] drop-shadow-2xl transition duration-700 group-hover:-rotate-3 group-hover:scale-105" />
                  </div>
                  <div className="mt-4 flex items-start justify-between">
                    <div>
                      <p className="font-display text-2xl">{b.name}</p>
                      <p className="text-sm text-ink-600">{b.notes.join(' · ')}</p>
                    </div>
                    <p className="font-semibold">{money(b.price)}</p>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Origins() {
  const [active, setActive] = useState(0)
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-paper-50 sm:py-32">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-accent">Origins</p>
          <h2 className="h-display mt-4 text-6xl sm:text-7xl">
            <SplitText text="Grown on the coffee belt" italic={[3, 4]} />
          </h2>
          <p className="mt-5 max-w-sm text-paper-100/60">Tap an origin to spin the globe.</p>
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {origins.map((o, i) => (
              <button key={o.name} onClick={() => setActive(i)} className={`rounded-2xl border p-4 text-left transition ${i === active ? 'border-accent bg-accent/15' : 'border-paper-100/10 hover:border-paper-100/30'}`}>
                <p className="font-display text-2xl">{o.name}</p>
                <p className="text-xs text-paper-100/55">{o.note}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="relative h-[420px] sm:h-[560px]">
          <GlobeScene points={origins} active={active} onSelect={setActive} />
        </div>
      </div>
    </section>
  )
}

function ReserveTeaser() {
  return (
    <section className="bg-paper-50 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[36px] bg-ink-900 text-paper-50 lg:grid-cols-2">
          <div className="relative min-h-[320px]">
            <img src={img(PH.interior, 1200)} alt="Kiln café interior" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-14">
            <p className="eyebrow text-accent">Reserve</p>
            <h2 className="h-display mt-4 text-6xl">
              Pick your <span className="italic text-accent">table</span> in 3D.
            </h2>
            <p className="mt-4 text-paper-100/65">See the room, choose a seat by the window, done.</p>
            <div className="mt-6 flex gap-6 text-sm text-paper-100/70">
              <span className="flex items-center gap-2">
                <Clock size={15} /> 8am – 5pm
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={15} /> 3 cafés
              </span>
            </div>
            <div className="mt-8">
              <Button to="/reserve" variant="light" icon={<ArrowUpRight size={16} />}>
                Book a table
              </Button>
            </div>
          </div>
        </div>
        <VelocityMarquee baseVelocity={1} className="mt-6">
          {[PH.art, PH.cafe, PH.croissant, PH.iced, PH.barista, PH.beans, PH.matcha, PH.cafe2].map((p) => (
            <img key={p} src={img(p, 500)} alt="" loading="lazy" className="mr-4 h-48 w-64 rounded-3xl object-cover sm:h-60 sm:w-80" />
          ))}
        </VelocityMarquee>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative overflow-hidden rounded-[40px] bg-ink-900 py-28 text-paper-50 sm:py-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(217,142,74,.3),transparent_55%)]" />
        <CupScene />
        <div className="container-x pointer-events-none relative z-[2] text-center">
          <h2 className="h-display mx-auto max-w-3xl text-6xl sm:text-9xl">
            Your cup is <span className="italic text-accent">waiting.</span>
          </h2>
          <div className="pointer-events-auto mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/menu" variant="light" size="lg">
              Order ahead
            </Button>
            <Button to="/visit" variant="outline-light" size="lg">
              Find a café
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
