import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X } from 'lucide-react'
import { useLockScroll } from '../../hooks/useMisc'
import { useApp } from '../../context/AppContext'

const ease = [0.22, 1, 0.36, 1]

function useEsc(open, onClose) {
  useEffect(() => {
    if (!open) return
    const on = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [open, onClose])
}

export function Modal({ open, onClose, children, className = '' }) {
  useLockScroll(open)
  useEsc(open, onClose)
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            data-lenis-prevent
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.5, ease }}
            className={`relative max-h-[92vh] w-full overflow-auto rounded-[28px] bg-paper-50 shadow-2xl ${className}`}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-ink-900/5 transition hover:rotate-90 hover:bg-ink-900/10"
            >
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function Drawer({ open, onClose, children, side = 'right', className = '', dark = false }) {
  useLockScroll(open)
  useEsc(open, onClose)
  const from = side === 'right' ? { x: '100%' } : side === 'left' ? { x: '-100%' } : { y: '100%' }
  const pos = side === 'right' ? 'right-0 top-0 h-full' : side === 'left' ? 'left-0 top-0 h-full' : 'bottom-0 left-0 right-0 max-h-[88vh] rounded-t-[28px]'
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.2 } }}>
          <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            data-lenis-prevent
            initial={from}
            animate={{ x: 0, y: 0 }}
            exit={from}
            transition={{ duration: 0.6, ease }}
            className={`absolute ${pos} w-full overflow-auto ${side !== 'bottom' ? 'sm:max-w-md' : ''} ${
              dark ? 'bg-ink-950 text-paper-50' : 'bg-paper-50'
            } shadow-2xl ${className}`}
          >
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function Toasts() {
  const { toasts } = useApp()
  return createPortal(
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[200] flex w-[min(92vw,380px)] -translate-x-1/2 flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.4, ease }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink-950 px-4 py-3.5 text-sm text-paper-50 shadow-2xl"
          >
            {t.tone === 'success' ? <CheckCircle2 size={18} className="text-soft" /> : <Info size={18} className="text-paper-300" />}
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body,
  )
}
