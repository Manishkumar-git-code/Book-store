import { motion } from 'framer-motion'
import { Plus, ShoppingCart } from 'lucide-react'
import useCartStore from '../store/useCartStore'
import useLibraryStore from '../store/useLibraryStore'

const BookCard = ({ book }) => {
  const addItem = useCartStore(state => state.addItem)
  const addBookToShelf = useLibraryStore(state => state.addBookToShelf)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-gray-100 mb-4">
        {book.cover ? (
          <img 
            src={book.cover} 
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-300">
            <span className="text-sm font-medium px-4 text-center">{book.title}</span>
          </div>
        )}
        
        {/* Hover Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
          <button 
            onClick={() => addItem(book)}
            className="p-3 bg-white text-indigo-600 rounded-full hover:bg-indigo-50 hover:scale-110 transition-all shadow-lg"
            title="Add to Cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button 
            onClick={() => addBookToShelf(book, 'want-to-read')}
            className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 hover:scale-110 transition-all shadow-lg"
            title="Add to Want to Read"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="flex-grow flex flex-col">
        <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-1">{book.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-1 mb-2">{book.author}</p>
        <div className="mt-auto flex items-center justify-between text-sm">
          <span className="font-medium text-indigo-600 font-mono">${(book.pages ? book.pages * 0.05 : 10).toFixed(2)}</span>
          <span className="text-gray-400 text-xs">{book.pages} pgs</span>
        </div>
      </div>
    </motion.div>
  )
}

export default BookCard
