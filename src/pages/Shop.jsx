import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BagArt, PageHeader } from '../components/layout/Layout'
import { Chips, Select } from '../components/ui/Controls'
import { TiltCard } from '../components/ui/Motion'
import { beans } from '../data/menu'
import { money } from '../context/AppContext'

export default function Shop() {
  const [roast, setRoast] = useState(null)
  const [sort, setSort] = useState('featured')
  const list = useMemo(() => {
    const r = beans.filter((b) => !roast || b.roast.startsWith(roast))
    const s = { featured: () => 0, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, score: (a, b) => b.score - a.score }
    return [...r].sort(s[sort])
  }, [roast, sort])
  return (
    <>
      <PageHeader eyebrow="Roasted Monday, shipped Tuesday" title="Shop beans" italic={[1]} />
      <section className="bg-paper-50 py-12 sm:py-16">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <Chips options={['Light', 'Medium', 'Dark']} value={roast} onChange={setRoast} />
            <Select
              className="sm:w-56"
              value={sort}
              onChange={setSort}
              options={[
                { value: 'featured', label: 'Featured' },
                { value: 'low', label: 'Price: low to high' },
                { value: 'high', label: 'Price: high to low' },
                { value: 'score', label: 'Cup score' },
              ]}
            />
          </div>
          <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((b, i) => (
                <motion.div key={b.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: i * 0.04 }}>
                  <TiltCard className="h-full rounded-[28px]" max={8}>
                    <Link to={`/shop/${b.id}`} className="group flex h-full flex-col rounded-[28px] bg-white p-5 ring-1 ring-ink-900/5">
                      <div className="relative grid aspect-square place-items-center rounded-3xl" style={{ background: `radial-gradient(circle at 50% 40%, ${b.color}55, #f4ebdf 70%)` }}>
                        <BagArt p={b} className="h-[78%] drop-shadow-2xl transition duration-700 group-hover:-rotate-3 group-hover:scale-105" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">{b.score} pts</span>
                      </div>
                      <div className="mt-4 flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-display text-2xl">{b.name}</p>
                          <p className="font-semibold">{money(b.price)}</p>
                        </div>
                        <p className="text-sm text-ink-600">
                          {b.origin} · {b.roast}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {b.notes.map((n) => (
                            <span key={n} className="rounded-full bg-paper-100 px-2.5 py-1 text-xs">
                              {n}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
