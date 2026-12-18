import { lazy, Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Minus, Plus, Repeat, Truck } from 'lucide-react'
import BeanCard from '../components/BeanCard'
import { Photo } from '../components/Photo'
import { Button, Select, Tabs } from '../components/ui/Controls'
import { Reveal } from '../components/ui/Motion'
import { BAG_SIZES, beans, GRINDS, img, PH } from '../data/menu'
import { money, useApp } from '../context/AppContext'
import NotFound from './NotFound'

const BagScene = lazy(() => import('../components/three/Scenes').then((m) => ({ default: m.BagScene })))

export default function Product() {
  const { id } = useParams()
  return <ProductView key={id} id={id} />
}

function ProductView({ id }) {
  const p = beans.find((b) => b.id === id)
  const { addToCart } = useApp()
  const [size, setSize] = useState('250g')
  const [grind, setGrind] = useState('Whole bean')
  const [plan, setPlan] = useState('once')
  const [every, setEvery] = useState('2 weeks')
  const [qty, setQty] = useState(1)
  const [media, setMedia] = useState('photo')
  if (!p) return <NotFound />
  const mult = BAG_SIZES.find((s) => s.value === size).mult
  const unit = +(p.price * mult * (plan === 'sub' ? 0.9 : 1)).toFixed(2)
  const profile = [
    ['Acidity', p.roast === 'Light' ? 85 : p.roast === 'Dark' ? 30 : 60],
    ['Body', p.roast === 'Light' ? 45 : p.roast === 'Dark' ? 90 : 68],
    ['Sweetness', 60 + (p.score % 5) * 6],
  ]
  const others = beans.filter((b) => b.id !== p.id).slice(0, 4)

  return (
    <>
      <section className="bg-ink-950 pb-14 pt-28 text-paper-50 sm:pt-32">
        <div className="container-x">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-paper-200/70 hover:text-paper-50">
            <ArrowLeft size={16} /> All beans
          </Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="relative h-[420px] overflow-hidden rounded-[32px] sm:h-[560px]" style={{ background: `radial-gradient(circle at 50% 45%, ${p.color}66, #120b08 70%)` }}>
                {media === '3d' ? (
                  <>
                    <Suspense fallback={null}>
                      <BagScene product={p} />
                    </Suspense>
                    <span className="glass pointer-events-none absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs">Drag to rotate · 3D bag</span>
                  </>
                ) : (
                  <motion.div key={media} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="absolute inset-0">
                    <Photo id={media === 'photo' ? p.img : PH.roaster} alt={media === 'photo' ? `${p.name} beans` : 'Beans cooling after the roast'} eager w={1400} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0" />
                  </motion.div>
                )}
              </div>
              <div className="mt-3 flex gap-2" role="tablist" aria-label="Product media">
                {[
                  ['photo', p.img, 'Beans'],
                  ['roast', PH.roaster, 'Roastery'],
                ].map(([k, pid, l]) => (
                  <button key={k} role="tab" aria-selected={media === k} aria-label={l} onClick={() => setMedia(k)} className={`relative size-16 overflow-hidden rounded-2xl border-2 transition sm:size-20 ${media === k ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                    <Photo id={pid} alt="" w={200} sizes="80px" className="absolute inset-0" />
                  </button>
                ))}
                <button role="tab" aria-selected={media === '3d'} onClick={() => setMedia('3d')} className={`grid size-16 place-items-center rounded-2xl border-2 bg-white/5 text-xs font-semibold uppercase tracking-wider transition sm:size-20 ${media === '3d' ? 'border-accent' : 'border-transparent hover:border-white/30'}`}>
                  3D bag
                </button>
              </div>
            </div>
            <div>
              <p className="eyebrow text-accent">
                {p.origin} · {p.roast} roast
              </p>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="h-display mt-4 text-7xl sm:text-8xl">
                {p.name}
              </motion.h1>
              <p className="mt-3 text-lg text-paper-100/70">Tastes like {p.notes.join(', ').toLowerCase()}.</p>

              <div className="mt-8 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs text-paper-200/60">Bag size</p>
                    <Tabs dark tabs={BAG_SIZES.map((s) => ({ value: s.value, label: s.label }))} value={size} onChange={setSize} />
                  </div>
                  <Select dark label="Grind" value={grind} onChange={setGrind} options={GRINDS} />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    ['once', 'One-time', 'Ships in 2 days', Truck],
                    ['sub', 'Subscribe · save 10%', 'Skip or cancel anytime', Repeat],
                  ].map(([v, l, d, I]) => (
                    <button key={v} onClick={() => setPlan(v)} className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${plan === v ? 'border-accent bg-accent/10' : 'border-paper-100/15 hover:border-paper-100/35'}`}>
                      <I size={18} className="mt-0.5 text-accent" />
                      <span>
                        <span className="block font-medium">{l}</span>
                        <span className="text-xs text-paper-100/55">{d}</span>
                      </span>
                    </button>
                  ))}
                </div>
                {plan === 'sub' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <Select dark label="Deliver every" value={every} onChange={setEvery} options={['1 week', '2 weeks', '4 weeks']} />
                  </motion.div>
                )}
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex items-center gap-2 rounded-full border border-paper-100/20 p-1">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Fewer" className="grid size-10 place-items-center rounded-full hover:bg-white/10">
                      <Minus size={15} />
                    </button>
                    <span className="w-6 text-center font-semibold">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} aria-label="More" className="grid size-10 place-items-center rounded-full hover:bg-white/10">
                      <Plus size={15} />
                    </button>
                  </div>
                  <Button
                    variant="light"
                    size="lg"
                    className="flex-1"
                    onClick={() => addToCart({ id: p.id, name: p.name, price: unit, color: p.color, img: img(p.img, 200), options: { size, grind, plan: plan === 'sub' ? `Every ${every}` : '' } }, qty)}
                  >
                    Add to bag · {money(unit * qty)}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-50 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="h-display text-5xl">Flavour profile</h2>
            <div className="mt-8 space-y-5">
              {profile.map(([l, v], i) => (
                <div key={l}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{l}</span>
                    <span className="text-ink-600">{v}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-ink-900/10">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.1 }} className="h-full rounded-full bg-accent" />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <h2 className="h-display text-5xl">Brew guide</h2>
            <dl className="mt-8 grid grid-cols-2 gap-3">
              {[
                ['Ratio', '1 : 16'],
                ['Water', '94°C'],
                ['Grind', grind === 'Whole bean' ? 'Medium-fine' : grind],
                ['Time', '3:00 min'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white p-5 ring-1 ring-ink-900/5">
                  <dt className="text-xs text-ink-500">{k}</dt>
                  <dd className="mt-1 font-display text-3xl">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="container-x mt-20">
          <h2 className="h-display text-5xl">
            You may <span className="italic text-accent">also like</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {others.map((b) => (
              <BeanCard key={b.id} b={b} compact />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
