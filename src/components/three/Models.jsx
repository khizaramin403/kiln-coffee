import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

/* ── canvas texture helpers ── */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function useLatteArt() {
  return useMemo(
    () =>
      canvasTex(512, 512, (g, w) => {
        const r = w / 2
        const grd = g.createRadialGradient(r, r, 10, r, r, r)
        grd.addColorStop(0, '#9a6236')
        grd.addColorStop(0.75, '#7a4523')
        grd.addColorStop(1, '#4a2612')
        g.fillStyle = grd
        g.fillRect(0, 0, w, w)
        g.fillStyle = '#f6eadb'
        // tulip / rosetta stack
        ;[
          [r, r + 95, 120, 70],
          [r, r + 20, 100, 60],
          [r, r - 50, 80, 50],
          [r, r - 110, 56, 40],
        ].forEach(([x, y, rx, ry]) => {
          g.beginPath()
          g.ellipse(x, y, rx, ry, 0, Math.PI, 0)
          g.ellipse(x, y, rx, ry * 0.45, 0, 0, Math.PI)
          g.fill()
          g.fillStyle = '#8a532c'
          g.beginPath()
          g.ellipse(x, y + 6, rx * 0.8, ry * 0.5, 0, Math.PI, 0)
          g.fill()
          g.fillStyle = '#f6eadb'
        })
        g.strokeStyle = '#f6eadb'
        g.lineWidth = 7
        g.beginPath()
        g.moveTo(r, r - 170)
        g.lineTo(r, r + 170)
        g.stroke()
      }),
    [],
  )
}

/* ── ceramic cup on saucer ── */
export function Cup({ color = '#f3ebe0', art = true, liquid = '#6b3c1f' }) {
  const latte = useLatteArt()
  const cupGeo = useMemo(() => {
    const pts = [
      [0, 0], [0.55, 0], [0.62, 0.04], [0.7, 0.3], [0.82, 0.72], [0.92, 1.1], [0.95, 1.14], [0.9, 1.15], [0.86, 1.1], [0.76, 0.72], [0.64, 0.3], [0.52, 0.12], [0, 0.12],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 72)
  }, [])
  const saucerGeo = useMemo(() => {
    const pts = [[0, 0], [1.25, 0], [1.5, 0.14], [1.47, 0.17], [1.25, 0.08], [0.7, 0.07], [0, 0.07]].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 72)
  }, [])
  return (
    <group>
      <mesh geometry={saucerGeo} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <group position={[0, 0.07, 0]}>
        <mesh geometry={cupGeo} castShadow>
          <meshStandardMaterial color={color} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.98, 0]}>
          <circleGeometry args={[0.865, 64]} />
          {art ? <meshStandardMaterial map={latte} roughness={0.5} /> : <meshStandardMaterial color={liquid} roughness={0.2} />}
        </mesh>
        <mesh position={[0.98, 0.62, 0]} rotation={[0, 0, -0.15]}>
          <torusGeometry args={[0.27, 0.065, 16, 40, Math.PI * 1.25]} />
          <meshStandardMaterial color={color} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

/* ── rising steam (shader) ── */
const steamVert = /* glsl */ `
uniform float uTime; varying vec2 vUv;
void main(){ vUv=uv; vec3 p=position;
  float s=sin(uv.y*4.0+uTime*1.3)*0.18*uv.y;
  p.x+=s; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`
const steamFrag = /* glsl */ `
uniform float uTime; varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 uv=vUv; uv.y-=uTime*0.25;
  float v=n(uv*vec2(4.0,3.0))*0.6+n(uv*vec2(8.0,6.0))*0.4;
  float a=smoothstep(0.45,0.85,v);
  a*=smoothstep(0.0,0.2,vUv.y)*smoothstep(1.0,0.45,vUv.y);
  a*=smoothstep(0.0,0.35,vUv.x)*smoothstep(1.0,0.65,vUv.x);
  gl_FragColor=vec4(vec3(1.0,0.96,0.9),a*0.55);
}`
export function Steam({ height = 2.6, width = 1.2, position = [0, 1.2, 0] }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  useFrame((s) => (uniforms.uTime.value = s.clock.elapsedTime))
  return (
    <group position={position}>
      {[0, Math.PI / 2].map((r) => (
        <mesh key={r} rotation={[0, r, 0]} position={[0, height / 2, 0]}>
          <planeGeometry args={[width, height, 16, 32]} />
          <shaderMaterial uniforms={uniforms} vertexShader={steamVert} fragmentShader={steamFrag} transparent depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

/* ── coffee bean geometry: ellipsoid with a carved crease ── */
export function useBeanGeometry() {
  return useMemo(() => {
    const g = new THREE.SphereGeometry(1, 24, 18)
    const p = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      v.x *= 0.72
      v.y *= 0.48
      if (v.y > 0) {
        const d = Math.abs(v.x + Math.sin(v.z * 2.2) * 0.06)
        if (d < 0.14) v.y -= (0.14 - d) * 1.6 * (1 - Math.abs(v.z) * 0.3)
      }
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
}

/** Many beans orbiting / swirling — `spread` motion value widens the orbit */
export function BeanSwarm({ count = 60, radius = 3, spread, scale = 0.16 }) {
  const ref = useRef()
  const geo = useBeanGeometry()
  const data = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        a: (i / count) * Math.PI * 2 + Math.random(),
        r: radius * (0.7 + Math.random() * 0.6),
        y: (Math.random() - 0.5) * 3,
        s: scale * (0.8 + Math.random() * 0.5),
        sp: 0.15 + Math.random() * 0.25,
        rot: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      })),
    [count, radius, scale],
  )
  const colors = useMemo(() => {
    const c = new Float32Array(count * 3)
    const base = new THREE.Color('#5a3420')
    for (let i = 0; i < count; i++) base.clone().offsetHSL(0, 0, (Math.random() - 0.5) * 0.12).toArray(c, i * 3)
    return c
  }, [count])
  const d = useMemo(() => new THREE.Object3D(), [])
  useFrame((st) => {
    const t = st.clock.elapsedTime
    const sp = spread?.get?.() ?? 0
    data.forEach((b, i) => {
      const a = b.a + t * b.sp
      const r = b.r * (1 + sp * 1.6)
      d.position.set(Math.cos(a) * r, b.y + Math.sin(t * 0.8 + i) * 0.25 + sp * b.y, Math.sin(a) * r)
      d.rotation.set(b.rot.x + t * 0.6, b.rot.y + t * 0.4, b.rot.z)
      d.scale.setScalar(b.s)
      d.updateMatrix()
      ref.current.setMatrixAt(i, d.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[geo, null, count]} castShadow>
      <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      <meshStandardMaterial roughness={0.45} metalness={0.05} />
    </instancedMesh>
  )
}

/** Beans falling like rain; they drift away from the pointer */
export function BeanRain({ count = 90, area = [16, 10] }) {
  const ref = useRef()
  const geo = useBeanGeometry()
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * area[0],
        y: Math.random() * area[1] - area[1] / 2,
        z: (Math.random() - 0.5) * 6,
        v: 0.6 + Math.random() * 1.2,
        r: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        s: 0.14 + Math.random() * 0.14,
        ox: 0,
      })),
    [count, area],
  )
  const d = useMemo(() => new THREE.Object3D(), [])
  useFrame((st, dt) => {
    const px = st.pointer.x * area[0] * 0.5
    const py = st.pointer.y * area[1] * 0.5
    data.forEach((b, i) => {
      b.y -= b.v * dt
      if (b.y < -area[1] / 2 - 1) {
        b.y = area[1] / 2 + 1
        b.x = (Math.random() - 0.5) * area[0]
      }
      const dx = b.x + b.ox - px
      const dy = b.y - py
      const dist = Math.hypot(dx, dy)
      const push = dist < 2 ? (2 - dist) * 0.08 * Math.sign(dx || 1) : 0
      b.ox = THREE.MathUtils.lerp(b.ox + push, 0, 0.03)
      b.r.x += dt * b.v
      b.r.y += dt * 0.7
      d.position.set(b.x + b.ox, b.y, b.z)
      d.rotation.set(b.r.x, b.r.y, b.r.z)
      d.scale.setScalar(b.s)
      d.updateMatrix()
      ref.current.setMatrixAt(i, d.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[geo, null, count]}>
      <meshStandardMaterial color="#6b3d22" roughness={0.4} />
    </instancedMesh>
  )
}

/* ── iced coffee glass ── */
export function IcedGlass({ liquid = ['#4a2a16', '#c99a6b'], straw = '#d98e4a' }) {
  const cubes = useMemo(
    () => Array.from({ length: 6 }, (_, i) => ({ p: [Math.sin(i * 2.1) * 0.32, 1.2 + i * 0.28, Math.cos(i * 2.1) * 0.32], r: [i, i * 2, i * 0.5] })),
    [],
  )
  return (
    <group>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.78, 0.66, 2.8, 48, 1, true]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.22} roughness={0.05} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.66, 0.66, 0.12, 48]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.4} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.7, 0.64, 1.1, 48]} />
        <meshStandardMaterial color={liquid[0]} roughness={0.15} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.74, 0.7, 0.8, 48]} />
        <meshStandardMaterial color={liquid[1]} roughness={0.2} transparent opacity={0.92} />
      </mesh>
      {cubes.map((c, i) => (
        <RoundedBox key={i} args={[0.36, 0.36, 0.36]} radius={0.06} position={c.p} rotation={c.r}>
          <meshPhysicalMaterial color="#eaf6ff" transparent opacity={0.5} roughness={0.05} clearcoat={1} />
        </RoundedBox>
      ))}
      <mesh position={[0.25, 2.3, 0]} rotation={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.06, 0.06, 2.6, 16]} />
        <meshStandardMaterial color={straw} />
      </mesh>
    </group>
  )
}

/* ── matcha glass ── */
export function MatchaGlass() {
  return (
    <group>
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.85, 0.75, 2.1, 48, 1, true]} />
        <meshPhysicalMaterial color="#fff" transparent opacity={0.2} roughness={0.05} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.78, 0.74, 0.9, 48]} />
        <meshStandardMaterial color="#f1ead9" roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.82, 0.78, 0.6, 48]} />
        <meshStandardMaterial color="#7f9a4c" roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.6, 0]} scale={[1, 0.25, 1]}>
        <sphereGeometry args={[0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#a8bd6e" roughness={0.8} />
      </mesh>
    </group>
  )
}

/* ── croissant from layered lobes ── */
export function Croissant() {
  const lobes = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const t = i / 6
        const a = Math.PI * (0.15 + t * 0.7)
        const s = 0.35 + Math.sin(t * Math.PI) * 0.45
        return { p: [Math.cos(a) * 1.3, s * 0.4, -Math.sin(a) * 0.6 + 0.4], s, r: a }
      }),
    [],
  )
  return (
    <group rotation={[0.2, 0, 0]}>
      {lobes.map((l, i) => (
        <mesh key={i} position={l.p} rotation={[0, l.r, 0.3]} scale={[l.s * 0.75, l.s * 0.62, l.s]} castShadow>
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial color={i % 2 ? '#c9853d' : '#d99a4e'} roughness={0.55} />
        </mesh>
      ))}
    </group>
  )
}

/* ── coffee bag with printed label ── */
export function Bag({ name = 'Kiln House', origin = 'Brazil', roast = 'Medium', color = '#d98e4a' }) {
  const label = useMemo(
    () =>
      canvasTex(512, 640, (g, w, h) => {
        g.fillStyle = '#f4ebdf'
        g.fillRect(0, 0, w, h)
        g.fillStyle = color
        g.fillRect(0, 0, w, 200)
        g.fillStyle = '#f4ebdf'
        g.font = 'italic 64px "Instrument Serif", Georgia, serif'
        g.textAlign = 'center'
        g.fillText('Kiln', w / 2, 120)
        g.fillStyle = '#1b120d'
        g.font = '58px "Instrument Serif", Georgia, serif'
        g.fillText(name, w / 2, 320)
        g.font = '600 26px Manrope, sans-serif'
        g.fillStyle = '#7a5643'
        g.fillText(origin.toUpperCase(), w / 2, 390)
        g.fillText(`${roast.toUpperCase()} ROAST · 250G`, w / 2, 440)
        g.strokeStyle = color
        g.lineWidth = 4
        g.strokeRect(40, 500, w - 80, 90)
        g.fillStyle = '#1b120d'
        g.font = '500 24px Manrope, sans-serif'
        g.fillText('SMALL BATCH · ROASTED BY FIRE', w / 2, 556)
      }),
    [name, origin, roast, color],
  )
  return (
    <group>
      <RoundedBox args={[1.6, 2.3, 0.75]} radius={0.12} smoothness={4} castShadow>
        <meshStandardMaterial color="#c4a07a" roughness={0.85} />
      </RoundedBox>
      <mesh position={[0, 1.25, 0]} castShadow>
        <boxGeometry args={[1.62, 0.22, 0.12]} />
        <meshStandardMaterial color="#9c7a55" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.05, 0.381]}>
        <planeGeometry args={[1.2, 1.5]} />
        <meshStandardMaterial map={label} roughness={0.6} />
      </mesh>
      <mesh position={[0.45, 0.88, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.03, 24]} />
        <meshStandardMaterial color="#3b281d" />
      </mesh>
    </group>
  )
}

/* ── dotted globe with the coffee belt highlighted ── */
export const latLon = (lat, lon, r) => {
  const phi = ((90 - lat) * Math.PI) / 180
  const th = ((lon + 180) * Math.PI) / 180
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th))
}

export function Globe({ points, active = 0, radius = 2, onSelect }) {
  const g = useRef()
  const dots = useMemo(() => {
    const n = 2600
    const pos = new Float32Array(n * 3)
    const col = new Float32Array(n * 3)
    const belt = new THREE.Color('#d98e4a')
    const base = new THREE.Color('#7a5643')
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = i * 2.399963
      pos.set([Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius], i * 3)
      const lat = (Math.asin(y) * 180) / Math.PI
      ;(Math.abs(lat) < 23.5 ? belt : base).toArray(col, i * 3)
    }
    return { pos, col }
  }, [radius])
  const pins = useMemo(() => points.map((p) => latLon(p.lat, p.lon, radius)), [points, radius])
  useFrame((s, dt) => {
    const v = pins[active]
    const target = -Math.atan2(v.x, v.z)
    let cur = g.current.rotation.y
    const diff = Math.atan2(Math.sin(target - cur), Math.cos(target - cur))
    g.current.rotation.y = cur + diff * Math.min(1, dt * 2.5)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, (points[active].lat * Math.PI) / 180 * 0.6, 2.5, dt)
  })
  return (
    <group ref={g}>
      <mesh>
        <sphereGeometry args={[radius * 0.985, 64, 64]} />
        <meshStandardMaterial color="#1b120d" roughness={0.9} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dots.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[dots.col, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.035} vertexColors sizeAttenuation />
      </points>
      {pins.map((v, i) => (
        <group key={i} position={v} onClick={(e) => (e.stopPropagation(), onSelect?.(i))} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
          <mesh>
            <sphereGeometry args={[i === active ? 0.11 : 0.07, 16, 16]} />
            <meshBasicMaterial color={i === active ? '#fbf6ef' : '#d98e4a'} />
          </mesh>
          {i === active && <PinRing />}
        </group>
      ))}
    </group>
  )
}
function PinRing() {
  const r = useRef()
  useFrame((s) => {
    const k = (s.clock.elapsedTime * 0.8) % 1
    r.current.scale.setScalar(1 + k * 1.4)
    r.current.material.opacity = 1 - k
    r.current.lookAt(0, 0, 0)
  })
  return (
    <mesh ref={r}>
      <ringGeometry args={[0.1, 0.13, 32]} />
      <meshBasicMaterial color="#fbf6ef" transparent side={THREE.DoubleSide} />
    </mesh>
  )
}
