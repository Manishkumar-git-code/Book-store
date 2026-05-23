import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  defaultDropAnimationSideEffects
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import useLibraryStore from '../store/useLibraryStore'
import Shelf from '../components/Shelf'
import BookSpine from '../components/BookSpine'

const LibraryPage = () => {
  const { shelves, moveBook, reorderShelf } = useLibraryStore()
  const [activeBook, setActiveBook] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event) => {
    const { active } = event
    const book = Object.values(shelves).flat().find(b => b.id === active.id)
    setActiveBook(book)
  }

  const handleDragOver = (event) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    // Find containers
    const activeContainer = Object.keys(shelves).find(key => 
      shelves[key].some(b => b.id === activeId)
    )
    const overContainer = Object.keys(shelves).find(key => 
      shelves[key].some(b => b.id === overId)
    ) || overId // If dragging over empty shelf

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return
    }

    // Move across containers
    moveBook(activeId, activeContainer, overContainer)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveBook(null)

    if (!over) return

    const activeId = active.id
    const overId = over.id

    const activeContainer = Object.keys(shelves).find(key => 
      shelves[key].some(b => b.id === activeId)
    )
    const overContainer = Object.keys(shelves).find(key => 
      shelves[key].some(b => b.id === overId)
    ) || overId

    if (activeContainer && overContainer && activeContainer === overContainer) {
      const shelfBooks = shelves[activeContainer]
      const activeIndex = shelfBooks.findIndex(b => b.id === activeId)
      const overIndex = shelfBooks.findIndex(b => b.id === overId)
      
      if (activeIndex !== overIndex) {
        reorderShelf(activeContainer, activeIndex, overIndex)
      }
    }
  }

  const dropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: '0.5',
        },
      },
    }),
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">My Library</h1>
        <p className="text-lg text-gray-500 mt-2">Organize your collection. Drag and drop books between shelves.</p>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="space-y-8">
          <Shelf id="want-to-read" title="Want to Read" items={shelves['want-to-read']} />
          <Shelf id="currently-reading" title="Currently Reading" items={shelves['currently-reading']} />
          <Shelf id="completed" title="Completed" items={shelves['completed']} />
        </div>

        <DragOverlay dropAnimation={dropAnimation}>
          {activeBook ? <BookSpine book={activeBook} /> : null}
        </DragOverlay>
      </DndContext>
    </motion.div>
  )
}

export default LibraryPage
