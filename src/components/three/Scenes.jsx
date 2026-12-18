import { Suspense, useMemo, useRef, useState } from 'react'
import Boundary from './Boundary'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float, Html, OrbitControls, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { AnimatePresence } from 'framer-motion'
import { Bag, BeanRain, BeanSwarm, Croissant, Cup, Globe, IcedGlass, MatchaGlass, Steam } from './Models'
import { useInView, useIsMobile } from '../../hooks/useMisc'

/** Respect the OS reduced-motion setting: render on demand instead of every frame */
const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function LazyCanvas({ children, fallback = null, className = '', camera, shadows = false, ...rest }) {
  const [ref, inView] = useInView({ rootMargin: '300px' })
  const mounted = useRef(false)
  if (inView) mounted.current = true
  return (
    <div ref={ref} className={className}>
      {mounted.current && (
        <Boundary fallback={fallback}>
          <Canvas frameloop={!inView ? 'never' : REDUCED ? 'demand' : 'always'} dpr={[1, 1.6]} camera={camera} shadows={shadows} gl={{ antialias: true, alpha: true }} {...rest}>
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </Boundary>
      )}
    </div>
  )
}

function Lights({ warm = 2.4 }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#ffe9d2', '#2a1c14', 0.6]} />
      <directionalLight position={[5, 8, 5]} intensity={warm} color="#ffd9b0" castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-6, 3, -4]} intensity={1.2} color="#d98e4a" />
      <pointLight position={[0, 4, -4]} intensity={10} color="#ff9a4a" distance={14} />
    </>
  )
}

/* ───────── HERO: cup + steam + orbiting beans, driven by scroll ───────── */
function HeroRig({ progress }) {
  const cup = useRef()
  const { camera, pointer } = useThree()
  useFrame((s, dt) => {
    const p = progress?.get?.() ?? 0
    cup.current.rotation.y = THREE.MathUtils.damp(cup.current.rotation.y, -0.6 + pointer.x * 0.3 + p * Math.PI * 1.2, 3, dt)
    cup.current.rotation.x = THREE.MathUtils.damp(cup.current.rotation.x, 0.15 + p * 0.55 - pointer.y * 0.08, 3, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 9 - p * 2.5, 3, dt)
    camera.lookAt(0, 0.6, 0)
  })
  return (
    <group ref={cup}>
      <Cup />
      <Steam position={[0, 1.15, 0]} />
    </group>
  )
}
export function HeroScene({ progress }) {
  const mobile = useIsMobile()
  return (
    <Boundary fallback={null}>
      <Canvas dpr={[1, mobile ? 1.4 : 1.8]} shadows camera={{ position: [0, 2.2, 9], fov: mobile ? 46 : 32 }} gl={{ antialias: true, alpha: true }}>
        <Lights />
        <group position={[mobile ? 0 : 2.5, mobile ? -0.2 : -0.5, 0]} scale={mobile ? 0.72 : 0.92}>
          <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
            <HeroRig progress={progress} />
          </Float>
          <BeanSwarm count={mobile ? 34 : 60} radius={2.6} spread={progress} />
          <ContactShadows position={[0, -0.4, 0]} opacity={0.5} scale={8} blur={2.6} color="#000" />
        </group>
        <Sparkles count={40} scale={[14, 8, 6]} size={2.5} speed={0.3} color="#ffb070" opacity={0.6} />
      </Canvas>
    </Boundary>
  )
}

/* ───────── bean rain backdrop ───────── */
export function BeanRainScene() {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, 10], fov: 45 }}>
      <Lights warm={2} />
      <BeanRain count={mobile ? 45 : 110} area={mobile ? [8, 12] : [18, 10]} />
    </LazyCanvas>
  )
}

/* ───────── menu model switcher ───────── */
const MODELS = {
  cup: () => (
    <group scale={1.15} position={[0, -0.6, 0]}>
      <Cup />
      <Steam position={[0, 1.15, 0]} height={2} />
    </group>
  ),
  iced: () => (
    <group scale={0.85} position={[0, -1.4, 0]}>
      <IcedGlass />
    </group>
  ),
  glass: () => (
    <group scale={1} position={[0, -1, 0]}>
      <MatchaGlass />
    </group>
  ),
  croissant: () => (
    <group scale={1.05} position={[0, -0.2, 0]}>
      <Croissant />
    </group>
  ),
}

function Switcher({ model }) {
  const g = useRef()
  const [shown, setShown] = useState(model)
  const phase = useRef(1)
  useFrame((s, dt) => {
    if (shown !== model) {
      phase.current = Math.max(0, phase.current - dt * 4)
      if (phase.current === 0) setShown(model)
    } else phase.current = Math.min(1, phase.current + dt * 3)
    const k = THREE.MathUtils.smootherstep(phase.current, 0, 1)
    g.current.scale.setScalar(k)
    g.current.rotation.y += dt * 0.5
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, 0.15 - s.pointer.y * 0.15, 3, dt)
  })
  const M = MODELS[shown]
  return (
    <group ref={g}>
      <M />
    </group>
  )
}
export function MenuModelScene({ model = 'cup' }) {
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 1.6, 7], fov: 35 }} shadows>
      <Lights />
      <Float speed={1.6} floatIntensity={0.5} rotationIntensity={0.1}>
        <Switcher model={model} />
      </Float>
      <ContactShadows position={[0, -1.6, 0]} opacity={0.45} scale={8} blur={2.5} />
    </LazyCanvas>
  )
}

/* ───────── globe ───────── */
export function GlobeScene({ points, active, onSelect }) {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, mobile ? 6.4 : 5.6], fov: 45 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 3, 5]} intensity={1.5} />
      <Globe points={points} active={active} onSelect={onSelect} />
      <Sparkles count={50} scale={[10, 8, 6]} size={2} speed={0.2} color="#d98e4a" />
    </LazyCanvas>
  )
}

/* ───────── product bag viewer ───────── */
export function BagScene({ product }) {
  return (
    <Boundary fallback={null}>
      <Canvas shadows dpr={[1, 1.8]} camera={{ position: [0, 0.6, 5.5], fov: 38 }} gl={{ alpha: true }}>
        <Lights />
        <Float speed={1.5} floatIntensity={0.6} rotationIntensity={0.2}>
          <Bag name={product.name} origin={product.origin} roast={product.roast} color={product.color} />
        </Float>
        <ContactShadows position={[0, -1.6, 0]} opacity={0.5} scale={6} blur={2.4} />
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
      </Canvas>
    </Boundary>
  )
}

/* ───────── reservation floor plan ───────── */
export const TABLES = [
  { id: 1, seats: 2, pos: [-4.2, 0, -2.2], kind: 'window' },
  { id: 2, seats: 2, pos: [-4.2, 0, 0], kind: 'window' },
  { id: 3, seats: 2, pos: [-4.2, 0, 2.2], kind: 'window' },
  { id: 4, seats: 4, pos: [-1.4, 0, -1.6], kind: 'main' },
  { id: 5, seats: 4, pos: [-1.4, 0, 1.6], kind: 'main' },
  { id: 6, seats: 4, pos: [1.4, 0, -1.6], kind: 'main' },
  { id: 7, seats: 4, pos: [1.4, 0, 1.6], kind: 'main' },
  { id: 8, seats: 6, pos: [4.3, 0, 1.8], kind: 'communal' },
  { id: 9, seats: 2, pos: [4.3, 0, -0.9], kind: 'bar' },
]

function Table({ t, state, onClick }) {
  const g = useRef()
  const [hover, setHover] = useState(false)
  const color = state === 'taken' ? '#5a3e2e' : state === 'selected' ? '#d98e4a' : hover ? '#e9d9c4' : '#bf9f78'
  const chairs = useMemo(() => {
    const n = t.seats
    const r = t.seats > 4 ? 1.15 : t.seats > 2 ? 0.95 : 0.8
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + Math.PI / 4
      return [Math.cos(a) * r, 0.28, Math.sin(a) * r, a]
    })
  }, [t.seats])
  useFrame((s, dt) => {
    const y = state === 'selected' ? 0.25 + Math.sin(s.clock.elapsedTime * 3) * 0.05 : hover && state !== 'taken' ? 0.12 : 0
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, y, 8, dt)
  })
  const top = t.seats > 4 ? [1.5, 0.9] : null
  return (
    <group
      ref={g}
      position={t.pos}
      onClick={(e) => {
        e.stopPropagation()
        if (state !== 'taken') onClick(t.id)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHover(true)
        document.body.style.cursor = state === 'taken' ? 'not-allowed' : 'pointer'
      }}
      onPointerOut={() => {
        setHover(false)
        document.body.style.cursor = ''
      }}
    >
      <mesh position={[0, 0.62, 0]} castShadow>
        {top ? <boxGeometry args={[top[0] * 1.3, 0.08, top[1]]} /> : <cylinderGeometry args={[t.seats > 2 ? 0.62 : 0.45, t.seats > 2 ? 0.62 : 0.45, 0.08, 40]} />}
        <meshStandardMaterial color={color} roughness={0.5} emissive={state === 'selected' ? '#d98e4a' : '#000'} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.6, 12]} />
        <meshStandardMaterial color="#2a1c14" />
      </mesh>
      {chairs.map(([x, y, z, a], i) => (
        <mesh key={i} position={top ? [x * 1.1, y, z * 0.75] : [x, y, z]} rotation={[0, -a, 0]} castShadow>
          <boxGeometry args={[0.32, 0.38, 0.32]} />
          <meshStandardMaterial color={state === 'taken' ? '#3b281d' : '#7a5643'} roughness={0.7} />
        </mesh>
      ))}
      <Html position={[0, 1.15, 0]} center distanceFactor={12} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        <div
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${state === 'selected' ? 'bg-accent text-white' : state === 'taken' ? 'bg-ink-800/80 text-paper-300/60' : 'bg-paper-50 text-ink-900'}`}
        >
          T{t.id} · {t.seats}
        </div>
      </Html>
    </group>
  )
}

function Room() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#3b281d" roughness={0.9} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-5.5 + i, 0.002, 0]}>
          <planeGeometry args={[0.02, 8]} />
          <meshBasicMaterial color="#2a1c14" />
        </mesh>
      ))}
      <mesh position={[0, 0.6, -4]} receiveShadow>
        <boxGeometry args={[12, 1.2, 0.15]} />
        <meshStandardMaterial color="#5a3e2e" />
      </mesh>
      <mesh position={[-6, 0.6, 0]}>
        <boxGeometry args={[0.15, 1.2, 8]} />
        <meshStandardMaterial color="#fff" transparent opacity={0.15} />
      </mesh>
      {/* counter */}
      <mesh position={[3.4, 0.55, -3]} castShadow>
        <boxGeometry args={[4.6, 1.1, 1]} />
        <meshStandardMaterial color="#1b120d" roughness={0.6} />
      </mesh>
      <mesh position={[3.4, 1.13, -3]}>
        <boxGeometry args={[4.8, 0.06, 1.1]} />
        <meshStandardMaterial color="#e9d9c4" roughness={0.3} />
      </mesh>
      <mesh position={[2.4, 1.45, -3.1]} castShadow>
        <boxGeometry args={[0.9, 0.6, 0.5]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.25} />
      </mesh>
      {[
        [-5.4, -3.4],
        [5.4, 3.4],
        [0, 3.5],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.22, 0.18, 0.5, 16]} />
            <meshStandardMaterial color="#bf9f78" />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <icosahedronGeometry args={[0.45, 1]} />
            <meshStandardMaterial color="#5d7a45" flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function PlanRig() {
  const { camera, pointer } = useThree()
  useFrame((s, dt) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 1.5, 2, dt)
    camera.lookAt(0, 0, 0.4)
  })
  return null
}

export function FloorPlanScene({ taken = [], selected, onSelect }) {
  const mobile = useIsMobile()
  return (
    <Boundary fallback={null}>
      <Canvas shadows dpr={[1, 1.7]} camera={{ position: [0, mobile ? 20 : 11, mobile ? 14 : 9], fov: mobile ? 40 : 40 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[4, 10, 6]}
          intensity={2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          color="#ffe2c4"
        />
        <pointLight position={[0, 4, 0]} intensity={8} color="#ffb070" />
        <PlanRig />
        <Room />
        {TABLES.map((t) => (
          <Table key={t.id} t={t} state={taken.includes(t.id) ? 'taken' : selected === t.id ? 'selected' : 'free'} onClick={onSelect} />
        ))}
      </Canvas>
    </Boundary>
  )
}

/* ───────── small floating cup for CTA / 404 ───────── */
export function CupScene({ tilt = 0.3 }) {
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 2, 8], fov: 35 }}>
      <Lights />
      <Float speed={2} floatIntensity={1} rotationIntensity={0.4}>
        <group rotation={[tilt, 0, 0]} position={[0, -0.6, 0]}>
          <Cup />
          <Steam position={[0, 1.15, 0]} height={2.2} />
        </group>
      </Float>
      <BeanSwarm count={30} radius={2.8} scale={0.14} />
    </LazyCanvas>
  )
}
