import { useEffect, useRef, useState } from 'react'

export function useInView(options = { rootMargin: '200px' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return [ref, inView]
}

export function useIsMobile(bp = 768) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.innerWidth < bp)
  useEffect(() => {
    const on = () => setM(window.innerWidth < bp)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [bp])
  return m
}

export function useClickOutside(ref, cb) {
  useEffect(() => {
    const on = (e) => ref.current && !ref.current.contains(e.target) && cb()
    document.addEventListener('pointerdown', on)
    return () => document.removeEventListener('pointerdown', on)
  }, [ref, cb])
}

/** Stop the smooth scroller while an overlay is open */
export function useLockScroll(locked) {
  useEffect(() => {
    if (!locked) return
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [locked])
}
