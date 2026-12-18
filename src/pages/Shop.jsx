import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHeader } from '../components/layout/Layout'
import BeanCard from '../components/BeanCard'
import { Chips, Select } from '../components/ui/Controls'
import { beans } from '../data/menu'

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
                  <BeanCard b={b} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
