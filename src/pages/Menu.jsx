import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Search } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { MenuStage } from '../components/RealKiln'
import { Button, Checkbox, Select, Tabs } from '../components/ui/Controls'
import { Modal } from '../components/ui/Overlays'
import { CATEGORIES, EXTRAS, img, menu, MILKS, SIZES } from '../data/menu'
import { money, useApp } from '../context/AppContext'

export default function Menu() {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(null)
  const list = useMemo(() => menu.filter((m) => (cat === 'all' || m.cat === cat) && m.name.toLowerCase().includes(q.toLowerCase())), [cat, q])
  const model = cat === 'all' ? 'cup' : CATEGORIES.find((c) => c.id === cat).model

  return (
    <>
      <PageHeader eyebrow="Order ahead · ready in 6 min" title="The menu" italic={[1]} />
      <section className="bg-paper-50 py-12 sm:py-16">
        <div className="container-x grid gap-10 grid-cols-1 lg:grid-cols-[420px_1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative h-[300px] overflow-hidden rounded-[32px] bg-ink-950 sm:h-[420px] lg:h-[560px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#5a3e2e,#120b08_70%)]" />
              <MenuStage model={model} caption={false} />
              <p className="absolute bottom-5 left-6 font-display text-3xl text-paper-50">{cat === 'all' ? 'Everything' : CATEGORIES.find((c) => c.id === cat).label}</p>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="no-scrollbar overflow-x-auto">
                <Tabs tabs={[{ value: 'all', label: 'All' }, ...CATEGORIES.map((c) => ({ value: c.id, label: c.label }))]} value={cat} onChange={setCat} />
              </div>
              <div className="relative sm:w-56">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search menu" className="field !py-3 !pl-10" />
              </div>
            </div>
            <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {list.map((m, i) => (
                  <motion.button
                    key={m.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, delay: i * 0.03 }}
                    onClick={() => setSel(m)}
                    className="group flex gap-4 rounded-3xl bg-white p-3 text-left ring-1 ring-ink-900/5 transition hover:shadow-xl hover:shadow-ink-900/5"
                  >
                    <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl">
                      <img src={img(m.img, 300)} alt={m.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col py-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-2xl leading-tight">{m.name}</p>
                        {m.tags[0] && <span className="shrink-0 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent-dark">{m.tags[0]}</span>}
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-ink-600">{m.desc}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="font-semibold">{money(m.price)}</span>
                        <span className="grid size-9 place-items-center rounded-full bg-ink-900 text-paper-50 transition group-hover:bg-accent">
                          <Plus size={16} />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
            {list.length === 0 && <p className="py-16 text-center font-display text-3xl text-ink-500">Nothing matches “{q}”.</p>}
          </div>
        </div>
      </section>
      <ItemModal item={sel} onClose={() => setSel(null)} />
    </>
  )
}

function ItemModal({ item, onClose }) {
  const { addToCart } = useApp()
  const [size, setSize] = useState('M')
  const [milk, setMilk] = useState('Whole')
  const [extras, setExtras] = useState([])
  const [qty, setQty] = useState(1)
  const isDrink = item && item.cat !== 'bakery'
  const unit = item ? item.price + (isDrink ? SIZES.find((s) => s.value === size).add + extras.reduce((s, e) => s + EXTRAS.find((x) => x.value === e).add, 0) : 0) : 0

  const close = () => {
    onClose()
    setTimeout(() => {
      setSize('M')
      setMilk('Whole')
      setExtras([])
      setQty(1)
    }, 300)
  }

  return (
    <Modal open={!!item} onClose={close} className="max-w-3xl">
      {item && (
        <div className="grid md:grid-cols-2">
          <img src={img(item.img, 800)} alt={item.name} className="h-60 w-full object-cover md:h-full" />
          <div className="space-y-5 p-7">
            <div>
              <p className="font-display text-4xl">{item.name}</p>
              <p className="mt-1 text-ink-600">{item.desc}</p>
            </div>
            {isDrink && (
              <>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Size</p>
                  <Tabs tabs={SIZES.map((s) => ({ value: s.value, label: s.value }))} value={size} onChange={setSize} />
                </div>
                <Select label="Milk" value={milk} onChange={setMilk} options={MILKS} />
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Extras</p>
                  {EXTRAS.map((e) => (
                    <div key={e.value} className="flex items-center justify-between">
                      <Checkbox checked={extras.includes(e.value)} onChange={(on) => setExtras(on ? [...extras, e.value] : extras.filter((x) => x !== e.value))} label={e.label} />
                      <span className="text-sm text-ink-600">+{money(e.add)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 rounded-full border border-ink-900/15 p-1">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Fewer" className="grid size-9 place-items-center rounded-full hover:bg-ink-900/5">
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="More" className="grid size-9 place-items-center rounded-full hover:bg-ink-900/5">
                  <Plus size={14} />
                </button>
              </div>
              <Button
                className="flex-1"
                onClick={() => {
                  addToCart(
                    {
                      id: item.id,
                      name: item.name,
                      price: +unit.toFixed(2),
                      img: img(item.img, 200),
                      options: isDrink ? { size: SIZES.find((s) => s.value === size).label.split(' ·')[0], milk, extras: extras.map((e) => EXTRAS.find((x) => x.value === e).label).join(', ') } : undefined,
                    },
                    qty,
                  )
                  close()
                }}
              >
                Add · {money(unit * qty)}
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
