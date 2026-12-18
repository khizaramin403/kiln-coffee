import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { img } from '../data/menu'

/*
  A real top-down cappuccino (1000 × 912 photo), cut into saucer and cup.
  On scroll the cup lifts off the saucer, tips, and pours: the stream floods
  the screen in the accent colour, which is the next section's background.
*/
const ID = 'photo-1572442388796-11668a67e53d'
const SRC = img(ID, 1400)
const SAUCER = 'ellipse(36.2% 39.7% at 51.5% 49.2%)'
const CUP = 'ellipse(21.9% 24% at 51.7% 47.5%)'
const HANDLE = 'polygon(70% 34.5%, 80.5% 32.6%, 82.4% 35.5%, 82% 39.6%, 79.5% 42.6%, 70% 42.8%)'

function Layer({ clip }) {
  return <img src={SRC} alt="" draggable={false} className="absolute inset-0 size-full select-none" style={{ clipPath: clip }} />
}

export function CupPour({ progress, className = '' }) {
  const box = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(mx, { stiffness: 90, damping: 15 })
  const py = useSpring(my, { stiffness: 90, damping: 15 })

  const tiltX = useTransform([progress, py], ([p, y]) => 18 + Math.min(p / 0.25, 1) * 22 - y * 14)
  const tiltY = useTransform(px, (x) => x * 18)
  // the cup lifts and tips toward the left rim
  const lift = useTransform(progress, [0.18, 0.4], [0, 160])
  const tipZ = useTransform(progress, [0.22, 0.45], [0, -38])
  const tipY = useTransform(progress, [0.22, 0.45], [0, -34])
  const cupX = useTransform(progress, [0.22, 0.45], ['0%', '-6%'])
  const shadow = useTransform(lift, [0, 160], [0.45, 0.15])
  // stream, splash and flood
  const stream = useTransform(progress, [0.4, 0.58], [0, 1])
  const streamOpacity = useTransform(progress, [0.38, 0.42, 0.9, 0.96], [0, 1, 1, 0])
  const flood = useTransform(progress, [0.52, 0.94], ['0%', '104%'])
  const waveOpacity = useTransform(progress, [0.5, 0.54], [0, 1])

  const move = (e) => {
    const r = box.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <div onPointerMove={move} onPointerLeave={() => (mx.set(0), my.set(0))} className={`absolute inset-0 ${className}`}>
      {/* the cup */}
      <div ref={box} className="absolute left-1/2 top-[58%] aspect-[1000/912] w-[min(118vw,560px)] -translate-x-1/2 -translate-y-1/2 md:left-[68%] md:top-1/2 md:w-[min(60vw,720px)]" style={{ perspective: 1400 }}>
        <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }} className="absolute inset-0">
          <motion.div style={{ opacity: shadow }} className="absolute inset-[8%] rounded-full bg-black blur-3xl" />
          <div className="absolute inset-0 [filter:drop-shadow(0_30px_40px_rgba(0,0,0,.5))]">
            <Layer clip={SAUCER} />
            {/* empty saucer well left behind when the cup lifts */}
            <div className="absolute rounded-[50%]" style={{ left: '29.8%', top: '23.5%', width: '43.8%', height: '48%', background: 'radial-gradient(circle at 50% 45%, #f6f3ef 0 52%, #e7e1d9 70%, #d9d1c6 100%)', boxShadow: 'inset 0 6px 18px rgba(80,60,40,.18)' }}>
              <div className="absolute inset-[22%] rounded-full border-[3px] border-[#b98a5c]/25" />
            </div>
          </div>
          <motion.div style={{ z: lift, rotateZ: tipZ, rotateY: tipY, x: cupX, transformOrigin: '30% 47.5%', transformStyle: 'preserve-3d' }} className="absolute inset-0">
            <div className="absolute inset-0 [filter:drop-shadow(0_40px_30px_rgba(0,0,0,.55))]">
              <Layer clip={CUP} />
              <Layer clip={HANDLE} />
            </div>
          </motion.div>
        </motion.div>
        {/* stream, falling from the cup's left rim to the bottom of the screen */}
        <motion.div style={{ opacity: streamOpacity }} className="pointer-events-none absolute left-[22%] top-[19%] h-[120vh] w-[3.2%]">
          <motion.div style={{ scaleY: stream }} className="kiln-stream absolute inset-0 origin-top rounded-b-full" />
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="kiln-drop absolute left-1/2 size-2 rounded-full bg-accent" style={{ animationDelay: `${i * 0.23}s`, marginLeft: (i % 2 ? 1 : -1) * (6 + i * 3) }} />
          ))}
        </motion.div>
      </div>

      {/* flood: rises to fill the screen with the next section's colour */}
      <motion.div style={{ height: flood, opacity: waveOpacity }} className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] bg-accent">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute -top-[38px] left-0 h-10 w-[200%] text-accent">
          <path className="kiln-wave" d="M0 30 Q75 0 150 30 T300 30 T450 30 T600 30 T750 30 T900 30 T1050 30 T1200 30 V60 H0Z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute -top-[26px] left-0 h-8 w-[200%] text-accent-dark/60">
          <path className="kiln-wave-slow" d="M0 30 Q75 60 150 30 T300 30 T450 30 T600 30 T750 30 T900 30 T1050 30 T1200 30 V60 H0Z" fill="currentColor" />
        </svg>
      </motion.div>
    </div>
  )
}
