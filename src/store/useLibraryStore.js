import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useLibraryStore = create(
  persist(
    (set, get) => ({
      shelves: {
        'want-to-read': [],
        'currently-reading': [],
        'completed': []
      },
      moveBook: (bookId, sourceShelfId, destShelfId) => {
        set((state) => {
          const sourceShelf = [...state.shelves[sourceShelfId]]
          const destShelf = [...state.shelves[destShelfId]]
          
          const bookIndex = sourceShelf.findIndex(b => b.id === bookId)
          if (bookIndex === -1) return state
          
          const [book] = sourceShelf.splice(bookIndex, 1)
          destShelf.push(book)
          
          return {
            shelves: {
              ...state.shelves,
              [sourceShelfId]: sourceShelf,
              [destShelfId]: destShelf
            }
          }
        })
      },
      addBookToShelf: (book, shelfId) => {
        set((state) => {
          // Prevent duplicates across all shelves
          const allBooks = Object.values(state.shelves).flat()
          if (allBooks.some(b => b.id === book.id)) {
            return state // Already in a shelf
          }
          
          return {
            shelves: {
              ...state.shelves,
              [shelfId]: [...state.shelves[shelfId], book]
            }
          }
        })
      },
      removeBookFromShelf: (bookId, shelfId) => {
        set((state) => ({
          shelves: {
            ...state.shelves,
            [shelfId]: state.shelves[shelfId].filter(b => b.id !== bookId)
          }
        }))
      },
      reorderShelf: (shelfId, activeIndex, overIndex) => {
        set((state) => {
          const newShelf = [...state.shelves[shelfId]]
          const [movedItem] = newShelf.splice(activeIndex, 1)
          newShelf.splice(overIndex, 0, movedItem)
          
          return {
            shelves: {
              ...state.shelves,
              [shelfId]: newShelf
            }
          }
        })
      }
    }),
    {
      name: 'bookstore-library',
    }
  )
)

export default useLibraryStore
