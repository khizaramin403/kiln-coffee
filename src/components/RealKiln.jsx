import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { img, PH } from '../data/menu'

const ease = [0.22, 1, 0.36, 1]

/** Pointer tilt shared by the photo stages */
function useTilt(max = 10) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), { stiffness: 120, damping: 16 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [max * 0.8, -max * 0.8]), { stiffness: 120, damping: 16 })
  const glare = useTransform([mx, my], ([x, y]) => `radial-gradient(circle at ${50 + x * 90}% ${50 + y * 90}%, rgba(255,255,255,.28), transparent 45%)`)
  const bind = {
    ref,
    onPointerMove: (e) => {
      const r = ref.current.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    },
    onPointerLeave: () => (mx.set(0), my.set(0)),
  }
  return { bind, rotateX, rotateY, glare }
}

/* ───────────── Printed bag ─────────────
   A real, blank kraft pouch photo (3:2). Each coffee's label is printed onto it:
   positioned, rotated and multiplied into the paper so creases show through. */
const POUCH = PH.pouch
const BAG = { cx: 49.2, cy: 50.2, w: 32.6, h: 76.7, angle: -10.6 } // % of the photo, degrees

export function PrintedBag({ product, className = '' }) {
  const { bind, rotateX, rotateY, glare } = useTilt(12)
  return (
    <div {...bind} className={className || 'relative'} style={{ perspective: 1200 }}>
      <motion.div style={{ rotateX, rotateY, x: '-50%', y: '-50%' }} className="absolute left-1/2 top-1/2 aspect-[3/2] h-[112%] max-w-none">
        <img src={img(POUCH, 1600)} alt={`${product.name}, a 250 g kraft bag`} className="absolute inset-0 size-full object-cover" draggable={false} />
        <div
          className="absolute"
          style={{ left: `${BAG.cx}%`, top: `${BAG.cy}%`, width: `${BAG.w}%`, height: `${BAG.h * (2 / 3)}%`, transform: `translate(-50%,-50%) rotate(${BAG.angle}deg)` }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-x-[9%] top-[17%] flex flex-col items-center text-center text-[#2a1a10] mix-blend-multiply [container-type:inline-size]"
            >
              <span className="text-[4.6cqw] font-semibold uppercase tracking-[.5em]">Kiln · Roasters</span>
              <span className="mt-[6cqw] h-px w-1/3 bg-current opacity-60" />
              <span className="mt-[7cqw] font-display text-[15cqw] italic leading-[.9]">{product.name}</span>
              <span className="mt-[5cqw] text-[5cqw] uppercase tracking-[.3em] opacity-80">{product.origin}</span>
              <span className="mt-[9cqw] grid size-[30cqw] place-items-center rounded-full border-[.8cqw] border-current" style={{ color: product.color === '#2a1c14' ? '#2a1a10' : product.color }}>
                <span className="font-display text-[8cqw] leading-none text-[#2a1a10]">{product.roast}</span>
              </span>
              <span className="mt-[9cqw] text-[4.8cqw] leading-relaxed">{product.notes.join(' · ')}</span>
              <span className="mt-[12cqw] text-[4cqw] uppercase tracking-[.4em] opacity-70">250 g · whole bean</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.div style={{ background: glare }} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />
      </motion.div>
    </div>
  )
}

/* ───────────── Menu stage ─────────────
   Real photos per menu category. Switching flips the stack in 3D, the next drink coming forward. */
export const STAGE = {
  cup: { id: PH.art, label: 'Flat white, poured to order' },
  iced: { id: PH.iced, label: 'Cold brew over clear ice' },
  glass: { id: PH.matcha, label: 'Ceremonial matcha, whisked' },
  croissant: { id: PH.croissant, label: 'Baked here before dawn' },
}

export function MenuStage({ model = 'cup', caption = true, className = '' }) {
  const { bind, rotateX, rotateY, glare } = useTilt(8)
  const s = STAGE[model] || STAGE.cup
  const behind = Object.keys(STAGE).filter((k) => k !== model)
  return (
    <div {...bind} className={`absolute inset-0 grid place-items-center ${className}`} style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative aspect-[4/5] h-[78%]">
        {/* the other drinks, fanned behind */}
        {behind.map((k, i) => (
          <motion.img
            key={k}
            src={img(STAGE[k].id, 500)}
            alt=""
            aria-hidden
            animate={{ x: `${(i - 1) * 34}%`, rotateY: (i - 1) * -18, z: -160 - Math.abs(i - 1) * 40, opacity: 0.45 }}
            transition={{ duration: 0.8, ease }}
            className="absolute inset-0 size-full rounded-[26px] object-cover brightness-50"
          />
        ))}
        <AnimatePresence initial={false}>
          <motion.div
            key={model}
            initial={{ rotateY: -70, x: '-30%', z: -200, opacity: 0 }}
            animate={{ rotateY: 0, x: 0, z: 0, opacity: 1 }}
            exit={{ rotateY: 70, x: '30%', z: -200, opacity: 0 }}
            transition={{ duration: 0.8, ease }}
            className="absolute inset-0 overflow-hidden rounded-[26px] shadow-[0_40px_80px_rgba(0,0,0,.55)]"
          >
            <img src={img(s.id, 900)} alt={s.label} className="size-full object-cover" />
            {caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
                <p className="font-display text-2xl italic text-paper-50">{s.label}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <motion.div style={{ background: glare, z: 1 }} className="pointer-events-none absolute inset-0 rounded-[26px] mix-blend-soft-light" />
      </motion.div>
    </div>
  )
}

/* ───────────── Craft: a real roaster dropping a batch, scrubbed by scroll ───────────── */
export const ROAST_DROP = 'photo-1573628684835-ca186702bbde'

export function RoastBackdrop() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1])
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 2])
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.img src={img(ROAST_DROP, 2000)} alt="" style={{ scale, y, rotate }} className="absolute inset-0 size-full object-cover opacity-55" />
      {/* heat shimmer rising off the drum */}
      <div className="kiln-heat absolute inset-0" />
    </div>
  )
}

/* ───────────── A real cappuccino, its latte art slowly turning ─────────────
   Same photo as the hero pour (1000 × 912). Only the crema inside the rim rotates. */
const CAPPU = PH.cappuccino
export function TurningLatte({ className = '', speed = 40 }) {
  return (
    <div className={`aspect-[1000/912] ${className || 'relative'}`} aria-hidden>
      <img src={img(CAPPU, 1200)} alt="" className="absolute inset-0 size-full object-cover [clip-path:ellipse(36.2%_39.7%_at_51.5%_49.2%)]" draggable={false} />
      <div className="absolute inset-0 [clip-path:ellipse(15.6%_17.1%_at_51.7%_47.5%)]">
        <img
          src={img(CAPPU, 1200)}
          alt=""
          draggable={false}
          className="absolute inset-0 size-full object-cover"
          style={{ transformOrigin: '51.7% 47.5%', animation: `kiln-turn ${speed}s linear infinite` }}
        />
      </div>
    </div>
  )
}

/* ───────────── Table booking on a real photo of the room ─────────────
   Photo 1521017432531 (3:2). Each hotspot sits on a real table. */
export const ROOM_PHOTO = 'photo-1521017432531-fbd92d768814'
export const TABLE_SPOTS = [
  { id: 1, x: 36, y: 47, seats: 2, where: 'Bar, left' },
  { id: 2, x: 64, y: 47, seats: 2, where: 'Bar, right' },
  { id: 3, x: 5.5, y: 49, seats: 2, where: 'Window ledge' },
  { id: 4, x: 15, y: 53, seats: 4, where: 'By the window' },
  { id: 5, x: 5.5, y: 63, seats: 4, where: 'Corner' },
  { id: 6, x: 66, y: 57, seats: 4, where: 'Long table, back' },
  { id: 7, x: 79, y: 65, seats: 4, where: 'Long table, front' },
  { id: 8, x: 86, y: 82, seats: 6, where: 'Big table' },
  { id: 9, x: 22, y: 89, seats: 2, where: 'Round table' },
]

export function RoomBooking({ taken = [], selected, onSelect }) {
  const [hover, setHover] = useState(null)
  const scroller = useRef(null)
  useEffect(() => {
    // on narrow screens the room is wider than the card: start centred
    const el = scroller.current
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [])
  return (
    <div ref={scroller} className="no-scrollbar absolute inset-0 overflow-x-auto overflow-y-hidden">
      <div className="relative h-full min-w-full" style={{ aspectRatio: '3 / 2' }}>
        <img src={img(ROOM_PHOTO, 1800)} alt="Inside the café: the bar, window tables and the long communal table" className="absolute inset-0 size-full object-cover" draggable={false} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/30" />
        {TABLE_SPOTS.map((t) => {
          const isTaken = taken.includes(t.id)
          const isSel = selected === t.id
          return (
            <button
              key={t.id}
              type="button"
              disabled={isTaken}
              onClick={() => onSelect(t.id)}
              onPointerEnter={() => setHover(t.id)}
              onPointerLeave={() => setHover(null)}
              aria-pressed={isSel}
              aria-label={`Table ${t.id}, ${t.where}, ${t.seats} seats${isTaken ? ', taken' : ''}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
            >
              {!isTaken && !isSel && <span className="absolute inset-0 animate-ping rounded-full bg-paper-50/40" />}
              <span
                className={`relative grid size-10 place-items-center rounded-full border-2 text-sm font-semibold shadow-lg backdrop-blur transition sm:size-11 ${
                  isSel ? 'scale-110 border-white bg-accent text-ink-950' : isTaken ? 'border-white/20 bg-ink-900/70 text-paper-200/50' : 'border-white bg-paper-50/85 text-ink-900 group-hover:scale-110 group-hover:bg-white'
                }`}
              >
                {t.id}
              </span>
              <AnimatePresence>
                {(hover === t.id || isSel) && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="glass pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-xs text-paper-50"
                  >
                    {t.where} · {t.seats} seats{isTaken ? ' · taken' : ''}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>
    </div>
  )
}
