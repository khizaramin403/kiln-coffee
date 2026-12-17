import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, MapPin, Navigation } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { Accordion, Button, Field, Select } from '../components/ui/Controls'
import { Reveal } from '../components/ui/Motion'
import { img, locations } from '../data/menu'
import { useApp } from '../context/AppContext'

const faqs = [
  { q: 'Do you have oat milk?', a: 'Yes, plus almond and skim. Oat is free.' },
  { q: 'Are dogs welcome?', a: 'Always. Water bowls at every door.' },
  { q: 'Can I host an event?', a: 'Our Shoreditch café is bookable after 7pm. Send us a note.' },
  { q: 'Do you do wholesale?', a: 'We supply 40+ cafés and offices. Ask about a tasting.' },
]

export default function Visit() {
  const { toast } = useApp()
  const [f, setF] = useState({ name: '', email: '', topic: 'General', msg: '' })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (v) => setF({ ...f, [k]: v?.target ? v.target.value : v })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Your name, please'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'A valid email, please'
    if (f.msg.trim().length < 8) er.msg = 'A few more words, please'
    setErr(er)
    if (Object.keys(er).length) return
    setSent(true)
    toast('Message sent. We reply within a day.', 'success')
  }
  return (
    <>
      <PageHeader eyebrow="Three cafés in London" title="Come say hi" italic={[2]} />
      <section className="bg-paper-50 py-14 sm:py-20">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.08} className="group overflow-hidden rounded-[28px] bg-white ring-1 ring-ink-900/5">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={img(l.img, 700)} alt={l.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="font-display text-3xl">{l.name}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-ink-600">
                  <MapPin size={14} /> {l.addr}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-ink-600">
                  <Clock size={14} /> {l.hours}
                </p>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(l.addr)}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-dark hover:underline">
                  <Navigation size={14} /> Directions
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-paper-100 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div className="rounded-[28px] bg-white p-7 ring-1 ring-ink-900/5 sm:p-10">
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-white">
                  <Check size={28} />
                </span>
                <p className="mt-5 font-display text-4xl">Thanks, {f.name.split(' ')[0]}.</p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setSent(false)
                    setF({ name: '', email: '', topic: 'General', msg: '' })
                  }}
                >
                  Send another
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <p className="font-display text-4xl">Drop us a line</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" value={f.name} onChange={set('name')} error={err.name} />
                  <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} />
                </div>
                <Select label="Topic" value={f.topic} onChange={set('topic')} options={['General', 'Events', 'Wholesale', 'Careers', 'Press']} />
                <Field textarea label="Message" value={f.msg} onChange={set('msg')} error={err.msg} />
                <Button type="submit">Send message</Button>
              </form>
            )}
          </div>
          <div>
            <p className="h-display text-6xl">
              Good to <span className="italic text-accent">know</span>
            </p>
            <div className="mt-6">
              <Accordion items={faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
