import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { getColorSync } from 'colorthief'

const BookSpine = ({ book }) => {
  const [bgColor, setBgColor] = useState(null)
  const [isHovered, setIsHovered] = useState(false)
  const imgRef = useRef(null)

  // Math for dimensions
  const pages = book.pages || 300
  const log10P = Math.log10(pages)
  const height = 200 * (0.6 + 0.15 * log10P)
  const calculatedWidth = 0.12 * pages
  const width = Math.max(24, Math.min(calculatedWidth, 60))

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: book.id, data: { ...book } })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    height: `${height}px`,
    width: `${width}px`,
    backgroundColor: bgColor || '#e5e7eb',
    zIndex: isDragging ? 50 : isHovered ? 40 : 1,
  }

  useEffect(() => {
    if (!book.cover) {
      setBgColor('#4f46e5') // fallback indigo
      return
    }

    const img = new Image()
    img.crossOrigin = 'Anonymous'
    img.src = book.cover
    
    img.onload = () => {
      try {
        const color = getColorSync(img)
        if (color) {
          setBgColor(color.hex())
        } else {
          setBgColor('#4f46e5')
        }
      } catch (e) {
        setBgColor('#4f46e5') // fallback
      }
    }
  }, [book.cover])

  // Need a darker shade of bgColor for the text if the background is too light, 
  // but for simplicity we'll just use a mix blend mode or light text
  
  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className={`relative rounded-sm cursor-grab active:cursor-grabbing flex items-center justify-center border-l border-r border-white/20 shadow-md transform-origin-bottom ${!bgColor ? 'animate-pulse' : ''} ${isDragging ? 'opacity-50 scale-105 shadow-2xl ring-2 ring-indigo-500' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Off-screen image for color extraction */}
      {book.cover && <img ref={imgRef} src={book.cover} alt="" className="hidden" crossOrigin="anonymous" />}
      
      {/* Spine Content */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-between py-2 overflow-hidden bg-gradient-to-r from-black/10 via-transparent to-white/10">
        <div className="w-full text-center">
           <span className="block text-white/90 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap -rotate-90 origin-center translate-y-12 drop-shadow-md">
             {book.title.length > 30 ? book.title.substring(0, 30) + '...' : book.title}
           </span>
        </div>
        <div className="w-3/4 h-1 border-t border-b border-white/30 mb-2"></div>
      </div>

      {/* Hover Tooltip - Framer Motion */}
      <AnimatePresence>
        {isHovered && !isDragging && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: -20, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-48 bg-white rounded-xl shadow-2xl p-3 z-50 pointer-events-none border border-gray-100"
          >
            {book.cover ? (
              <img src={book.cover} alt={book.title} className="w-full h-auto rounded-lg shadow-sm mb-3" />
            ) : (
              <div className="w-full aspect-[2/3] bg-indigo-50 rounded-lg flex items-center justify-center mb-3">
                 <span className="text-xs text-indigo-400">No Cover</span>
              </div>
            )}
            <h4 className="font-bold text-gray-900 text-sm leading-tight mb-1">{book.title}</h4>
            <p className="text-xs text-gray-500">{book.author}</p>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BookSpine
