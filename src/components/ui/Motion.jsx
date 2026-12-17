import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  animate,
} from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Fade + rise when scrolled into view */
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', once = true }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </M>
  )
}

/** Word-by-word masked rise (React Bits "SplitText" style) */
export function SplitText({ text, className = '', delay = 0, stagger = 0.06, italic = [] }) {
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className={`inline-block ${italic.includes(i) ? 'italic text-accent' : ''}`}
            initial={{ y: '110%', rotate: 4 }}
            whileInView={{ y: '0%', rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Words light up as the paragraph scrolls through the viewport */
export function ScrollText({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length
        return <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]} word={w} />
      })}
    </p>
  )
}
function Word({ progress, range, word }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const blur = useTransform(progress, range, ['blur(4px)', 'blur(0px)'])
  return (
    <motion.span style={{ opacity, filter: blur }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  )
}

/** Animated number counter */
export function CountUp({ to, suffix = '', prefix = '', duration = 2.2, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration, ease, onUpdate: (v) => setVal(v) })
    return () => c.stop()
  }, [inView, to, duration])
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

/** Velocity-reactive infinite marquee (React Bits "ScrollVelocity" style) */
export function VelocityMarquee({ children, baseVelocity = 2, className = '' }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [-1000, 0, 1000], [-4, 0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)
  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * Math.abs(f)
    baseX.set(baseX.get() + move)
  })
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="inline-flex" style={{ x }}>
        {children}
        {children}
      </motion.div>
    </div>
  )
}
const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** Element drifts toward the cursor (React Bits "Magnet" style) */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** 3D perspective tilt card with glare (React Bits "TiltedCard" style) */
export function TiltCard({ children, className = '', max = 10 }) {
  const ref = useRef(null)
  const rx = useSpring(0, { stiffness: 150, damping: 18 })
  const ry = useSpring(0, { stiffness: 150, damping: 18 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glare = useTransform([gx, gy], ([a, b]) => `radial-gradient(circle at ${a}% ${b}%, rgba(255,255,255,.28), transparent 55%)`)
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="group/tilt relative h-full"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return
          const r = ref.current.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width
          const py = (e.clientY - r.top) / r.height
          ry.set((px - 0.5) * max * 2)
          rx.set(-(py - 0.5) * max * 2)
          gx.set(px * 100)
          gy.set(py * 100)
        }}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        {children}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          style={{ background: glare, borderRadius: 'inherit' }}
        />
      </motion.div>
    </div>
  )
}

/** Image that drifts vertically as it scrolls */
export function ParallaxImg({ src, alt = '', className = '', amount = 12 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale: 1 + amount / 50 }}
        className="h-full w-full object-cover"
      />
    </div>
  )
}

/** Image reveal with a wipe */
export function ImageReveal({ src, alt = '', className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        initial={{ scale: 1.3, clipPath: 'inset(100% 0 0 0)' }}
        whileInView={{ scale: 1, clipPath: 'inset(0% 0 0 0)' }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 1.4, ease }}
      />
    </div>
  )
}
