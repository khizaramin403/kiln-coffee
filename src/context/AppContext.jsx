import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const Ctx = createContext(null)
const KEY = import.meta.env.VITE_STORE_KEY || 'store'
const load = (k, f) => {
  try {
    const v = localStorage.getItem(`${KEY}:${k}`)
    return v ? JSON.parse(v) : f
  } catch {
    return f
  }
}

/** App-wide state: cart, favourites, user, toasts and overlay flags */
export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => load('cart', []))
  const [favorites, setFavorites] = useState(() => load('favs', []))
  const [user, setUser] = useState(() => load('user', null))
  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => localStorage.setItem(`${KEY}:cart`, JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem(`${KEY}:favs`, JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem(`${KEY}:user`, JSON.stringify(user)), [user])

  const toast = useCallback((message, tone = 'default') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, message, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000)
  }, [])

  /** item: { id, name, price, img, options?: {label: value} } */
  const addToCart = useCallback(
    (item, qty = 1, { open = true } = {}) => {
      const key = item.key || `${item.id}|${JSON.stringify(item.options || {})}`
      setCart((c) => {
        const ex = c.find((x) => x.key === key)
        return ex ? c.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x)) : [...c, { ...item, key, qty }]
      })
      toast(`${item.name} added to bag`, 'success')
      if (open) setCartOpen(true)
    },
    [toast],
  )
  const updateQty = useCallback((key, qty) => setCart((c) => (qty <= 0 ? c.filter((x) => x.key !== key) : c.map((x) => (x.key === key ? { ...x, qty } : x)))), [])
  const clearCart = useCallback(() => setCart([]), [])
  const toggleFavorite = useCallback(
    (id) =>
      setFavorites((f) => {
        const has = f.includes(id)
        toast(has ? 'Removed from wishlist' : 'Saved to wishlist', has ? 'default' : 'success')
        return has ? f.filter((x) => x !== id) : [...f, id]
      }),
    [toast],
  )

  const count = cart.reduce((s, x) => s + x.qty, 0)
  const subtotal = cart.reduce((s, x) => s + x.qty * x.price, 0)

  const value = useMemo(
    () => ({ cart, addToCart, updateQty, clearCart, count, subtotal, cartOpen, setCartOpen, favorites, toggleFavorite, user, setUser, authOpen, setAuthOpen, toasts, toast }),
    [cart, addToCart, updateQty, clearCart, count, subtotal, cartOpen, favorites, toggleFavorite, user, authOpen, toasts, toast],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useApp = () => useContext(Ctx)
export const money = (n, cur = '$') => `${cur}${n.toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`
