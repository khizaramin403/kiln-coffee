import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { img, srcSet } from '../data/menu'

/** Responsive Unsplash photo with a skeleton and fade-in */
export function Photo({ id, alt, className = '', imgClassName = '', sizes = '(min-width: 1024px) 33vw, 100vw', eager = false, w = 1200, imgStyle }) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true)
  }, [id])
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative '}overflow-hidden bg-ink-900/10 ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-white/5" />}
      <img
        ref={ref}
        src={img(id, w)}
        srcSet={srcSet(id)}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        style={imgStyle}
        className={`absolute inset-0 size-full object-cover transition duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </div>
  )
}

/** Photo card that tilts in 3D toward the pointer, with a moving glare */
export function TiltPhoto({ children, className = '', max = 10 }) {
  const ref = useRef(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })
  const rx = useTransform(sy, [0, 1], [max, -max])
  const ry = useTransform(sx, [0, 1], [-max, max])
  const glare = useTransform([sx, sy], ([a, b]) => `radial-gradient(40% 40% at ${a * 100}% ${b * 100}%, rgba(255,255,255,.35), transparent 70%)`)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width)
    y.set((e.clientY - r.top) / r.height)
  }
  const leave = () => {
    x.set(0.5)
    y.set(0.5)
  }
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative size-full">
        {children}
        <motion.div style={{ background: glare }} className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light" />
      </motion.div>
    </div>
  )
}
