import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ShoppingBag } from 'lucide-react'
import { Button, Field, Select, Tabs } from '../components/ui/Controls'
import { locations } from '../data/menu'
import { money, useApp } from '../context/AppContext'

export default function Checkout() {
  const { cart, subtotal, clearCart, toast } = useApp()
  const [mode, setMode] = useState('pickup')
  const [loc, setLoc] = useState('soho')
  const [f, setF] = useState({ name: '', email: '', phone: '', address: '', city: '', pay: 'card' })
  const [err, setErr] = useState({})
  const [order, setOrder] = useState(null)
  const set = (k) => (v) => setF({ ...f, [k]: v?.target ? v.target.value : v })
  const delivery = mode === 'delivery' ? (subtotal >= 30 ? 0 : 3.5) : 0
  const total = subtotal + delivery

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Your name, please'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'A valid email, please'
    if (mode === 'delivery' && f.address.trim().length < 5) er.address = 'Full address, please'
    if (mode === 'delivery' && !f.city.trim()) er.city = 'City, please'
    setErr(er)
    if (Object.keys(er).length) return toast('Check the highlighted fields')
    setOrder({ id: Math.floor(Math.random() * 9000) + 1000, total, mode })
    clearCart()
  }

  if (order)
    return (
      <section className="grid min-h-screen place-items-center bg-ink-950 px-5 text-center text-paper-50">
        <div>
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="mx-auto grid size-20 place-items-center rounded-full bg-accent">
            <Check size={36} />
          </motion.span>
          <p className="h-display mt-6 text-6xl sm:text-7xl">Order #{order.id}</p>
          <p className="mt-3 text-paper-100/70">{order.mode === 'pickup' ? 'Ready for pickup in about 6 minutes.' : 'Out for delivery in about 35 minutes.'}</p>
          <p className="mt-1 text-paper-100/70">Paid {money(order.total)} (demo)</p>
          <Button to="/" variant="light" className="mt-8">
            Back home
          </Button>
        </div>
      </section>
    )

  if (!cart.length)
    return (
      <section className="grid min-h-screen place-items-center bg-paper-50 px-5 text-center">
        <div>
          <ShoppingBag size={44} className="mx-auto text-ink-500" />
          <p className="mt-4 font-display text-4xl">Your bag is empty</p>
          <Button to="/menu" className="mt-6">
            Browse the menu
          </Button>
        </div>
      </section>
    )

  return (
    <section className="bg-paper-50 pb-20 pt-32">
      <div className="container-x">
        <h1 className="h-display text-6xl sm:text-7xl">Checkout</h1>
        <div className="mt-10 grid gap-8 grid-cols-1 lg:grid-cols-[1fr_380px]">
          <form id="co" onSubmit={submit} noValidate className="space-y-6 rounded-[28px] bg-white p-7 ring-1 ring-ink-900/5 sm:p-10">
            <Tabs tabs={[{ value: 'pickup', label: 'Pickup' }, { value: 'delivery', label: 'Delivery' }]} value={mode} onChange={setMode} />
            {mode === 'pickup' ? (
              <Select label="Pickup from" value={loc} onChange={setLoc} options={locations.map((l) => ({ value: l.id, label: `${l.name} · ${l.addr}` }))} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
                <Field label="Address" value={f.address} onChange={set('address')} error={err.address} />
                <Field label="City" value={f.city} onChange={set('city')} error={err.city} />
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" value={f.name} onChange={set('name')} error={err.name} autoComplete="name" />
              <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} autoComplete="email" />
            </div>
            <Field label="Phone (optional)" type="tel" value={f.phone} onChange={set('phone')} />
            <div>
              <p className="mb-2 text-xs font-medium text-ink-900/60">Payment</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {[
                  ['card', 'Card'],
                  ['apple', 'Apple Pay'],
                  ['store', 'Pay in store'],
                ].map(([v, l]) => (
                  <button type="button" key={v} onClick={() => set('pay')(v)} className={`rounded-2xl border p-4 text-sm font-medium transition ${f.pay === v ? 'border-ink-800 bg-ink-800 text-paper-50' : 'border-ink-900/15'}`}>
                    {l}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-500">Demo checkout. No payment is taken.</p>
            </div>
          </form>
          <aside className="self-start rounded-[28px] bg-ink-900 p-7 text-paper-50 lg:sticky lg:top-24">
            <p className="font-display text-3xl">Summary</p>
            <ul className="mt-5 space-y-3">
              {cart.map((it) => (
                <li key={it.key} className="flex justify-between gap-3 text-sm">
                  <span className="text-paper-100/80">
                    {it.qty} × {it.name}
                  </span>
                  <span>{money(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="my-5 h-px bg-paper-100/10" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-paper-100/70">Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paper-100/70">Delivery</span>
                <span>{mode === 'pickup' ? 'Free' : delivery ? money(delivery) : 'Free over $30'}</span>
              </div>
              <div className="flex justify-between pt-2 text-lg font-semibold">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>
            <Button type="submit" form="co" variant="light" size="lg" className="mt-6 w-full">
              Place order
            </Button>
          </aside>
        </div>
      </div>
    </section>
  )
}
