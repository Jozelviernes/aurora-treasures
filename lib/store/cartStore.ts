import { create } from 'zustand'
import { persist } from 'zustand/middleware'
// persist — saves cart to localStorage so it survives page refresh
import type { CartItem, Product } from '@/types'

type CartStore = {
  // ── STATE ──
  items: CartItem[]

  // ── ACTIONS ──
  addItem:      (product: Product, quantity?: number) => void
  removeItem:   (productId: string) => void
  updateQty:    (productId: string, quantity: number) => void
  clearCart:    () => void

  // ── COMPUTED ──
  totalItems:   () => number
  totalPrice:   () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // ── ADD ITEM ──
      addItem: (product, quantity = 1) => {
        const items = get().items
        const existing = items.find((i) => i.product.id === product.id)

        if (existing) {
          // Product already in cart — increase quantity
          set({
            items: items.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          })
        } else {
          // New product — add to cart
          set({ items: [...items, { product, quantity }] })
        }
      },

      // ── REMOVE ITEM ──
      removeItem: (productId) => {
        set({
          items: get().items.filter((i) => i.product.id !== productId),
        })
      },

      // ── UPDATE QUANTITY ──
      updateQty: (productId, quantity) => {
        if (quantity <= 0) {
          // Remove if quantity reaches 0
          get().removeItem(productId)
          return
        }
        set({
          items: get().items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        })
      },

      // ── CLEAR CART ──
      clearCart: () => set({ items: [] }),

      // ── TOTAL ITEMS ──
      // counts total quantity across all items
      totalItems: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      // ── TOTAL PRICE ──
      totalPrice: () =>
        get().items.reduce(
          (sum, i) => sum + i.product.price * i.quantity,
          0
        ),
    }),
    {
      name: 'aurora-cart',
      // key used in localStorage — cart persists across page refreshes
    }
  )
)