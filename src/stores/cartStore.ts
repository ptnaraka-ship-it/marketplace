import { create } from 'zustand'
import type { CartItem, Product, ProductVariant } from '../types'

interface CartState {
  items: CartItem[]
  addItem: (p: Product, v: ProductVariant) => void
  removeItem: (id: string) => void
  clear: () => void
  totalPrice: () => number
  totalQty: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (p, v) => {
    const items = [...get().items]
    const found = items.find(i => i.variant.id === v.id)
    if (found) found.qty += 1
    else items.push({ product: p, variant: v, qty: 1 })
    set({ items })
  },
  removeItem: (id) => set({ items: get().items.filter(i => i.variant.id !== id) }),
  clear: () => set({ items: [] }),
  totalPrice: () => get().items.reduce((s, i) => s + i.product.price * i.qty, 0),
  totalQty: () => get().items.reduce((s, i) => s + i.qty, 0),
}))