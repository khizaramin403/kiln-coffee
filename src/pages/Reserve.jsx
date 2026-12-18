import { lazy, Suspense, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, Check } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { Button, Field, Select, Stepper } from '../components/ui/Controls'
import { Modal } from '../components/ui/Overlays'
import { locations, TIMES } from '../data/menu'
import { useApp } from '../context/AppContext'

const FloorPlanScene = lazy(() => import('../components/three/Scenes').then((m) => ({ default: m.FloorPlanScene })))
const TABLES_META = [2, 2, 2, 4, 4, 4, 4, 6, 2]

// deterministic "availability" from the chosen slot
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

export default function Reserve() {
  const { toast } = useApp()
  const today = new Date().toISOString().split('T')[0]
  const [loc, setLoc] = useState('soho')
  const [date, setDate] = useState(today)
  const [time, setTime] = useState('10:00')
  const [guests, setGuests] = useState(2)
  const [table, setTable] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', note: '' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(null)

  const taken = useMemo(() => {
    const h = hash(`${loc}${date}${time}`)
    return TABLES_META.map((seats, i) => i + 1).filter((id, i) => (h >> i) % 3 === 0 || TABLES_META[i] < guests)
  }, [loc, date, time, guests])
  const sel = table && !taken.includes(table) ? table : null

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!sel) er.table = 'Pick a table on the plan'
    if (form.name.trim().length < 2) er.name = 'Your name, please'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'A valid email, please'
    setErr(er)
    if (Object.keys(er).length) return toast(er.table || 'Check the highlighted fields')
    setDone({ code: `KLN-${(hash(form.email + date) % 90000) + 10000}` })
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const location = locations.find((l) => l.id === loc)

  return (
    <>
      <PageHeader eyebrow="Free · up to 6 guests" title="Book a table" italic={[2]} />
      <section className="bg-paper-50 py-12 sm:py-16">
        <div className="container-x grid gap-8 grid-cols-1 lg:grid-cols-[1fr_400px]">
          <div>
            <div className="grid gap-3 rounded-[28px] bg-white p-4 ring-1 ring-ink-900/5 sm:grid-cols-4">
              <Select label="Café" value={loc} onChange={setLoc} options={locations.map((l) => ({ value: l.id, label: l.name }))} />
              <Field label="Date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value || today)} />
              <Select label="Time" value={time} onChange={setTime} options={TIMES} />
              <div>
                <p className="mb-1.5 text-xs font-medium text-ink-900/60">Guests</p>
                <div className="field !py-2">
                  <Stepper label="" value={guests} onChange={(v) => setGuests(Math.max(1, v))} min={1} max={6} />
                </div>
              </div>
            </div>
            <div className="relative mt-5 h-[420px] overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_50%_40%,#3b281d,#120b08_75%)] sm:h-[560px]">
              <Suspense fallback={<div className="grid h-full place-items-center text-paper-200/60">Loading floor plan…</div>}>
                <FloorPlanScene taken={taken} selected={sel} onSelect={setTable} />
              </Suspense>
              <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2 text-xs">
                {[
                  ['bg-paper-300', 'Free'],
                  ['bg-accent', 'Yours'],
                  ['bg-ink-600', 'Taken'],
                ].map(([c, l]) => (
                  <span key={l} className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 text-paper-50">
                    <span className={`size-2.5 rounded-full ${c}`} /> {l}
                  </span>
                ))}
              </div>
              <p className="glass pointer-events-none absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs text-paper-50">
                {sel ? `Table ${sel} selected` : 'Tap a free table'}
              </p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="space-y-4 self-start rounded-[28px] bg-white p-7 ring-1 ring-ink-900/5 lg:sticky lg:top-24">
            <p className="font-display text-3xl">Your details</p>
            <div className="rounded-2xl bg-paper-100 p-4 text-sm">
              <p className="font-semibold">
                {location.name} · {new Date(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })} · {time}
              </p>
              <p className="text-ink-600">
                {guests} {guests === 1 ? 'guest' : 'guests'} · {sel ? `Table ${sel}` : 'No table yet'}
              </p>
            </div>
            <Field placeholder="Full name" aria-label="Full name" value={form.name} onChange={set('name')} error={err.name} />
            <Field placeholder="Email" aria-label="Email" type="email" value={form.email} onChange={set('email')} error={err.email} />
            <Field placeholder="Phone (optional)" aria-label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
            <Field textarea placeholder="Anything we should know?" aria-label="Note" value={form.note} onChange={set('note')} />
            <Button type="submit" size="lg" className="w-full" icon={<CalendarCheck size={17} />}>
              Confirm booking
            </Button>
          </form>
        </div>
      </section>

      <Modal open={!!done} onClose={() => setDone(null)} className="max-w-md">
        {done && (
          <div className="p-8 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-white">
              <Check size={30} />
            </motion.span>
            <p className="mt-5 font-display text-4xl">You’re booked</p>
            <p className="mt-2 text-ink-600">
              Table {sel} at {location.name}, {time}.
            </p>
            <p className="mt-4 inline-block rounded-full bg-paper-100 px-4 py-2 font-mono text-sm">{done.code}</p>
            <Button className="mt-6 w-full" onClick={() => setDone(null)}>
              Done
            </Button>
          </div>
        )}
      </Modal>
    </>
  )
}
