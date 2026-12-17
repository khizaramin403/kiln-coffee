import { useCallback, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Minus, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useClickOutside } from '../../hooks/useMisc'

const ease = [0.22, 1, 0.36, 1]

const btnStyles = {
  primary: 'bg-ink-800 text-paper-50 hover:bg-ink-700',
  light: 'bg-paper-200 text-ink-950 hover:bg-paper-300',
  accent: 'bg-accent text-white hover:bg-accent-dark',
  outline: 'border border-ink-900/20 text-ink-900 hover:bg-ink-900 hover:text-paper-50',
  'outline-light': 'border border-paper-100/30 text-paper-50 hover:bg-paper-50 hover:text-ink-950',
  ghost: 'text-ink-900 hover:bg-ink-900/5',
}

export function Button({ children, variant = 'primary', size = 'md', to, className = '', icon, ...rest }) {
  const sizes = { sm: 'h-10 px-4 text-sm', md: 'h-12 px-6 text-[15px]', lg: 'h-14 px-8 text-base' }
  const cls = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-colors duration-300 disabled:opacity-50 disabled:pointer-events-none ${sizes[size]} ${btnStyles[variant]} ${className}`
  const inner = (
    <>
      <span className="relative inline-flex overflow-hidden">
        <span className="inline-flex items-center gap-2 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-full">
          {children}
        </span>
        <span className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  )
}

/** Accessible custom dropdown */
export function Select({ label, value, onChange, options, placeholder = 'Select', dark = false, className = '', icon, up = false }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const id = useId()
  useClickOutside(
    ref,
    useCallback(() => setOpen(false), []),
  )
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  const current = opts.find((o) => o.value === value)

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((a) => Math.min(a + 1, opts.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (open) {
        onChange(opts[active].value)
        setOpen(false)
      } else setOpen(true)
    } else if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      {label && (
        <label htmlFor={id} className={`mb-1.5 block text-xs font-medium ${dark ? 'text-paper-200/70' : 'text-ink-900/60'}`}>
          {label}
        </label>
      )}
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className={`${dark ? 'field-dark' : 'field'} flex items-center justify-between gap-2 text-left`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {icon}
          <span className={`truncate ${current ? '' : dark ? 'text-paper-200/50' : 'text-ink-900/45'}`}>
            {current ? current.label : placeholder}
          </span>
        </span>
        <ChevronDown size={16} className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            data-lenis-prevent
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25, ease }}
            className={`absolute left-0 right-0 z-50 ${up ? 'bottom-full mb-2 origin-bottom' : 'mt-2 origin-top'} max-h-72 overflow-auto rounded-2xl border border-ink-900/10 bg-paper-50 p-1.5 text-ink-950 shadow-2xl shadow-ink-950/20`}
          >
            {opts.map((o, i) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  onChange(o.value)
                  setOpen(false)
                }}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  i === active ? 'bg-ink-900/[0.06]' : ''
                } ${o.value === value ? 'font-semibold text-ink-700' : ''}`}
              >
                {o.label}
                {o.value === value && <Check size={15} />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Dual-thumb range slider */
export function RangeSlider({ min, max, step = 1, value, onChange, format = (v) => v }) {
  const [lo, hi] = value
  const pct = (v) => ((v - min) / (max - min)) * 100
  return (
    <div>
      <div className="relative h-6">
        <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-ink-900/10" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-ink-700"
          style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }}
        />
        <input
          aria-label="Minimum"
          type="range"
          className="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          onChange={(e) => onChange([Math.min(+e.target.value, hi - step), hi])}
        />
        <input
          aria-label="Maximum"
          type="range"
          className="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          onChange={(e) => onChange([lo, Math.max(+e.target.value, lo + step)])}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs font-medium text-ink-900/60">
        <span>{format(lo)}</span>
        <span>{format(hi)}</span>
      </div>
    </div>
  )
}

export function Slider({ label, min, max, step = 1, value, onChange, format = (v) => v }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className="text-ink-900/60">{label}</span>
        <span className="font-semibold">{format(value)}</span>
      </div>
      <div className="relative h-6">
        <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-ink-900/10" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent"
          style={{ width: `${((value - min) / (max - min)) * 100}%` }}
        />
        <input
          aria-label={label}
          type="range"
          className="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(+e.target.value)}
        />
      </div>
    </div>
  )
}

export function Field({ label, error, dark, textarea, className = '', ...rest }) {
  const id = useId()
  const C = textarea ? 'textarea' : 'input'
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className={`mb-1.5 block text-xs font-medium ${dark ? 'text-paper-200/70' : 'text-ink-900/60'}`}>
          {label}
        </label>
      )}
      <C
        id={id}
        className={`${dark ? 'field-dark' : 'field'} ${textarea ? 'min-h-32 resize-none' : ''} ${error ? '!border-red-400' : ''}`}
        aria-invalid={!!error}
        {...rest}
      />
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-xs text-red-500">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Chips({ options, value, onChange, multiple = false }) {
  const isOn = (o) => (multiple ? value.includes(o) : value === o)
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() =>
            multiple ? onChange(isOn(o) ? value.filter((v) => v !== o) : [...value, o]) : onChange(isOn(o) ? null : o)
          }
          className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
            isOn(o)
              ? 'border-ink-800 bg-ink-800 text-paper-50'
              : 'border-ink-900/15 text-ink-900 hover:border-ink-900/40'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export function Stepper({ value, onChange, min = 0, max = 10, label }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-ink-900/70">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label}`} onClick={() => onChange(Math.max(min, value - 1))} className="grid size-9 place-items-center rounded-full border border-ink-900/15 hover:bg-ink-900/5">
          <Minus size={14} />
        </button>
        <span className="w-8 text-center font-semibold">{value === 0 ? 'Any' : `${value}+`}</span>
        <button type="button" aria-label={`More ${label}`} onClick={() => onChange(Math.min(max, value + 1))} className="grid size-9 place-items-center rounded-full border border-ink-900/15 hover:bg-ink-900/5">
          <Plus size={14} />
        </button>
      </div>
    </div>
  )
}

export function Tabs({ tabs, value, onChange, dark = false, className = '' }) {
  return (
    <div className={`relative inline-flex rounded-full p-1 ${dark ? 'bg-white/10' : 'bg-ink-900/[0.06]'} ${className}`}>
      {tabs.map((t) => {
        const v = typeof t === 'string' ? t : t.value
        const l = typeof t === 'string' ? t : t.label
        const on = v === value
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              on ? (dark ? 'text-ink-950' : 'text-paper-50') : dark ? 'text-paper-100/70' : 'text-ink-900/70'
            }`}
          >
            {on && (
              <motion.span
                layoutId={`tab-${tabs.map((x) => x.value ?? x).join()}`}
                className={`absolute inset-0 -z-10 rounded-full ${dark ? 'bg-paper-100' : 'bg-ink-800'}`}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            {l}
          </button>
        )
      })}
    </div>
  )
}

export function Accordion({ items, dark = false }) {
  const [open, setOpen] = useState(0)
  return (
    <div className={`divide-y ${dark ? 'divide-paper-100/10' : 'divide-ink-900/10'}`}>
      {items.map((it, i) => (
        <div key={i}>
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
          >
            <span className="font-display text-xl sm:text-2xl">{it.q}</span>
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                open === i ? 'rotate-45 border-accent bg-accent text-white' : dark ? 'border-paper-100/20' : 'border-ink-900/15'
              }`}
            >
              <Plus size={16} />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="overflow-hidden"
              >
                <p className={`max-w-2xl pb-6 leading-relaxed ${dark ? 'text-paper-100/70' : 'text-ink-900/70'}`}>{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <span
        className={`grid size-5 place-items-center rounded-md border transition ${
          checked ? 'border-ink-700 bg-ink-700 text-paper-50' : 'border-ink-900/25'
        }`}
      >
        {checked && <Check size={13} strokeWidth={3} />}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}
