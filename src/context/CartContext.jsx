import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProductById } from '../data/products'
import { useLanguage } from '../i18n/LanguageContext'
import { useToast } from './ToastContext'

const CartContext = createContext(null)
const STORAGE_KEY = 'jasserbee:cart'
const MAX_QUANTITY = 20

function sanitizeCart(value) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  return value
    .map((item) => {
      if (!item || typeof item.id !== 'string') return null
      const product = getProductById(item.id)
      const quantity = Math.min(MAX_QUANTITY, Math.max(1, Number.parseInt(item.quantity ?? item.qty, 10) || 1))
      if (!product || seen.has(item.id)) return null
      seen.add(item.id)
      return { id: item.id, quantity }
    })
    .filter(Boolean)
}

function readInitialCart() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? sanitizeCart(JSON.parse(stored)) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart)
  const { t, tv } = useLanguage()
  const { toast } = useToast()

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* stockage indisponible */
    }
  }, [items])

  const addItem = useCallback(
    (productId, quantity = 1) => {
      const product = getProductById(productId)
      if (!product) return
      const safeQuantity = Math.min(MAX_QUANTITY, Math.max(1, Number(quantity) || 1))
      setItems((current) => {
        const existing = current.find((item) => item.id === productId)
        if (existing) {
          return current.map((item) =>
            item.id === productId
              ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + safeQuantity) }
              : item,
          )
        }
        return [...current, { id: productId, quantity: safeQuantity }]
      })
      toast({
        title: t('toast.addedTitle'),
        message: t('toast.addedText', { name: tv(product.name) }),
        actionTo: '/panier',
        actionLabel: t('toast.viewCart'),
      })
    },
    [t, toast, tv],
  )

  const setQuantity = useCallback((productId, quantity) => {
    const safeQuantity = Math.min(MAX_QUANTITY, Math.max(1, Number.parseInt(quantity, 10) || 1))
    setItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, quantity: safeQuantity } : item)),
    )
  }, [])

  const increase = useCallback((productId) => {
    setItems((current) =>
      current.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) }
          : item,
      ),
    )
  }, [])

  const decrease = useCallback((productId) => {
    setItems((current) =>
      current.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item,
      ),
    )
  }, [])

  const removeItem = useCallback(
    (productId) => {
      setItems((current) => current.filter((item) => item.id !== productId))
      toast({ message: t('toast.removed') })
    },
    [t, toast],
  )

  const clearCart = useCallback(() => {
    setItems([])
    toast({ message: t('toast.cleared') })
  }, [t, toast])

  const detailedItems = useMemo(
    () =>
      items
        .map((item) => ({ ...item, product: getProductById(item.id) }))
        .filter((item) => Boolean(item.product)),
    [items],
  )

  const count = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items])

  const subtotal = useMemo(
    () =>
      detailedItems.reduce(
        (total, item) => total + (item.product.price != null ? item.product.price * item.quantity : 0),
        0,
      ),
    [detailedItems],
  )

  const hasUnpriced = useMemo(
    () => detailedItems.some((item) => item.product.price == null),
    [detailedItems],
  )

  const value = useMemo(
    () => ({
      items,
      detailedItems,
      count,
      subtotal,
      hasUnpriced,
      isEmpty: items.length === 0,
      maxQuantity: MAX_QUANTITY,
      addItem,
      setQuantity,
      increase,
      decrease,
      removeItem,
      clearCart,
    }),
    [
      items,
      detailedItems,
      count,
      subtotal,
      hasUnpriced,
      addItem,
      setQuantity,
      increase,
      decrease,
      removeItem,
      clearCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart doit être utilisé dans <CartProvider>')
  return context
}
