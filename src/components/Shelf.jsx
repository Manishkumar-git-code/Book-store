import { useDroppable } from '@dnd-kit/core'
import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable'
import BookSpine from './BookSpine'

const Shelf = ({ id, title, items }) => {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 pl-4 border-l-4 border-indigo-500">{title}</h2>
      
      <div 
        ref={setNodeRef}
        className={`relative w-full h-[240px] flex items-end px-8 pb-4 transition-all duration-300 ${isOver ? 'bg-indigo-50/50 rounded-t-xl' : ''}`}
      >
        {/* Books Container */}
        <SortableContext items={items.map(i => i.id)} strategy={horizontalListSortingStrategy}>
          <div className="flex items-end gap-1 z-10 w-full overflow-x-auto overflow-y-visible py-4 pl-4 min-h-[220px]">
            {items.map((book) => (
              <BookSpine key={book.id} book={book} />
            ))}
            {items.length === 0 && (
              <div className="text-gray-400 italic text-sm py-8 self-center w-full text-center">
                This shelf is empty. Drag books here!
              </div>
            )}
          </div>
        </SortableContext>
        
        {/* Wooden Shelf Background */}
        <div className="absolute bottom-0 left-0 w-full h-6 bg-[var(--shelf-wood)] shadow-[0_8px_16px_var(--shelf-shadow)] rounded-sm border-t border-white/20">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-multiply"></div>
        </div>
      </div>
    </div>
  )
}

export default Shelf
