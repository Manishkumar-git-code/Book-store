import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (book) => {
        const { items } = get()
        if (!items.find((i) => i.id === book.id)) {
          set({ items: [...items, book] })
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        // Mock price based on pages or ID for now, since APIs might not have price
        return get().items.reduce((total, item) => total + (item.pages ? item.pages * 0.05 : 10), 0)
      }
    }),
    {
      name: 'bookstore-cart',
    }
  )
)

export default useCartStore
