import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { money, useApp } from '../../context/AppContext'
import { Drawer } from '../ui/Overlays'
import { Button } from '../ui/Controls'
import { Magnetic } from '../ui/Motion'

export const NAV = [
  { to: '/menu', label: 'Menu' },
  { to: '/shop', label: 'Shop beans' },
  { to: '/reserve', label: 'Reserve' },
  { to: '/story', label: 'Our story' },
  { to: '/visit', label: 'Visit' },
]

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`} aria-label="Kiln Coffee home">
      <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
        <path d="M10 17h18v6a9 9 0 0 1-18 0z" fill="currentColor" />
        <path d="M28 18.5h2.5a3.5 3.5 0 0 1 0 7H28" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M16 6c-1.6 2.2 1.6 3.8 0 6M21 5c-1.6 2.2 1.6 4.4 0 7.5" stroke="#d98e4a" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[28px] leading-none">
        Kiln<span className="text-accent">.</span>
      </span>
    </Link>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-accent" />
}

export function Navbar() {
  const { count, setCartOpen } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    let last = 0
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > last && y > 500)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [loc.pathname])

  return (
    <>
      <motion.header animate={{ y: hidden ? -110 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-x-0 top-0 z-[80] px-3 pt-3 sm:px-5">
        <div className={`mx-auto flex max-w-[1320px] items-center justify-between rounded-full px-4 py-2 text-paper-50 transition-all duration-500 sm:px-6 ${scrolled ? 'border border-white/10 bg-ink-950/75 shadow-2xl backdrop-blur-xl' : 'border border-transparent'}`}>
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `relative rounded-full px-4 py-2 text-sm transition-colors ${isActive ? 'text-paper-50' : 'text-paper-100/65 hover:text-paper-50'}`}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                    {n.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setCartOpen(true)} aria-label={`Open bag, ${count} items`} className="relative grid size-10 place-items-center rounded-full transition hover:bg-white/10">
              <ShoppingBag size={18} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-white">
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <div className="hidden md:block">
              <Magnetic>
                <Button to="/menu" variant="light" size="sm" icon={<ArrowUpRight size={16} />}>
                  Order ahead
                </Button>
              </Magnetic>
            </div>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full bg-white/10 lg:hidden">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.header>

      <Drawer open={open} onClose={() => setOpen(false)} dark className="flex flex-col">
        <div className="flex items-center justify-between p-6">
          <Logo />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-white/10">
            <X size={18} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
          {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => (
            <motion.div key={n.to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.06, duration: 0.6 }}>
              <NavLink to={n.to} end className={({ isActive }) => `block py-1.5 font-display text-5xl ${isActive ? 'italic text-accent' : ''}`}>
                {n.label}
              </NavLink>
            </motion.div>
          ))}
        </nav>
        <div className="p-6">
          <Button to="/menu" variant="light" className="w-full">
            Order ahead
          </Button>
        </div>
      </Drawer>
      <CartDrawer />
    </>
  )
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, subtotal } = useApp()
  const nav = useNavigate()
  return (
    <Drawer open={cartOpen} onClose={() => setCartOpen(false)} className="flex flex-col">
      <div className="flex items-center justify-between border-b border-ink-900/10 p-6">
        <h2 className="font-display text-3xl">Your bag</h2>
        <button onClick={() => setCartOpen(false)} aria-label="Close bag" className="grid size-10 place-items-center rounded-full bg-ink-900/5">
          <X size={18} />
        </button>
      </div>
      {cart.length === 0 ? (
        <div className="grid flex-1 place-items-center p-10 text-center">
          <div>
            <ShoppingBag size={40} className="mx-auto text-ink-500" />
            <p className="mt-4 font-display text-2xl">Your bag is empty</p>
            <Button
              className="mt-6"
              onClick={() => {
                setCartOpen(false)
                nav('/menu')
              }}
            >
              Browse menu
            </Button>
          </div>
        </div>
      ) : (
        <>
          <ul className="flex-1 space-y-4 overflow-auto p-6">
            <AnimatePresence initial={false}>
              {cart.map((it) => (
                <motion.li key={it.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30, height: 0 }} className="flex gap-4">
                  {it.img ? <img src={it.img} alt="" className="size-20 rounded-2xl object-cover" /> : <div className="size-20 rounded-2xl" style={{ background: it.color }} />}
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="font-medium">{it.name}</p>
                      <p className="font-medium">{money(it.price * it.qty)}</p>
                    </div>
                    {it.options && <p className="mt-0.5 text-xs text-ink-600">{Object.values(it.options).filter(Boolean).join(' · ')}</p>}
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => updateQty(it.key, it.qty - 1)} aria-label="Decrease" className="grid size-8 place-items-center rounded-full border border-ink-900/15">
                        {it.qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{it.qty}</span>
                      <button onClick={() => updateQty(it.key, it.qty + 1)} aria-label="Increase" className="grid size-8 place-items-center rounded-full border border-ink-900/15">
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="space-y-4 border-t border-ink-900/10 p-6">
            <div className="flex justify-between text-lg">
              <span>Subtotal</span>
              <span className="font-semibold">{money(subtotal)}</span>
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={() => {
                setCartOpen(false)
                nav('/checkout')
              }}
            >
              Checkout
            </Button>
          </div>
        </>
      )}
    </Drawer>
  )
}

export function Footer() {
  const { toast } = useApp()
  const [email, setEmail] = useState('')
  return (
    <footer className="grain relative overflow-hidden bg-ink-950 text-paper-100">
      <div className="container-x relative z-[2] pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="h-display text-5xl">
              Fresh roasts, <span className="italic text-accent">monthly.</span>
            </p>
            <form
              className="mt-6 flex max-w-md gap-2 rounded-full border border-paper-100/15 p-1.5"
              onSubmit={(e) => {
                e.preventDefault()
                if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Enter a valid email')
                toast('Subscribed. First roast note is on its way.', 'success')
                setEmail('')
              }}
            >
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email" aria-label="Email" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-paper-200/40" />
              <Button variant="light" size="sm">
                Subscribe
              </Button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <div>
              <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-paper-200/50">Explore</h4>
              <ul className="space-y-2.5 text-sm">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="text-paper-100/75 hover:text-paper-50">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-paper-200/50">Hours</h4>
              <p className="text-sm leading-relaxed text-paper-100/75">
                Mon–Fri 7–19
                <br />
                Sat–Sun 8–18
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-paper-200/50">Say hi</h4>
              <p className="text-sm leading-relaxed text-paper-100/75">
                hello@kiln.coffee
                <br />
                @kilncoffee
              </p>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-paper-100/10 py-6 text-xs text-paper-200/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Kiln Coffee Roasters. Portfolio concept.</p>
          <p>React · Three.js · Framer Motion</p>
        </div>
      </div>
      <p className="pointer-events-none relative z-[2] select-none text-center font-display text-[30vw] leading-[0.75] text-paper-100/[0.05]">Kiln.</p>
    </footer>
  )
}

export function PageHeader({ eyebrow, title, italic = [], children, scene, className = '' }) {
  return (
    <section className={`grain relative overflow-hidden bg-ink-950 pb-16 pt-36 text-paper-50 sm:pb-20 sm:pt-44 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(217,142,74,.25),transparent_60%)]" />
      {scene}
      <div className="container-x relative z-[2]">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="h-display mt-4 max-w-4xl text-6xl sm:text-8xl">
          {title.split(' ').map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
              <motion.span className={`inline-block ${italic.includes(i) ? 'italic text-accent' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        {children}
      </div>
    </section>
  )
}

/** Flat illustrated coffee bag for product cards */
export function BagArt({ p, className = '' }) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden>
      <defs>
        <linearGradient id={`g${p.id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#1b120d" />
          <stop offset=".5" stopColor="#2a1c14" />
          <stop offset="1" stopColor="#1b120d" />
        </linearGradient>
      </defs>
      <path d="M30 34 L170 34 L176 240 Q100 252 24 240 Z" fill={`url(#g${p.id})`} />
      <rect x="28" y="22" width="144" height="18" rx="3" fill="#120b08" />
      <rect x="50" y="78" width="100" height="130" rx="6" fill="#f4ebdf" />
      <rect x="50" y="78" width="100" height="40" rx="6" fill={p.color} />
      <text x="100" y="104" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#f4ebdf">
        Kiln
      </text>
      <text x="100" y="146" textAnchor="middle" fontFamily="Instrument Serif, serif" fontSize="15" fill="#1b120d">
        {p.name}
      </text>
      <text x="100" y="166" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="7" letterSpacing="1.5" fill="#7a5643">
        {p.origin.toUpperCase()}
      </text>
      <text x="100" y="190" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="7" letterSpacing="1.5" fill="#7a5643">
        {p.roast.toUpperCase()} ROAST
      </text>
      <circle cx="140" cy="58" r="6" fill="#3b281d" />
    </svg>
  )
}
