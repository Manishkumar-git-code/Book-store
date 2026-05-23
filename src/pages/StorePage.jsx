import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { fetchGoogleBooks, fetchOpenLibraryBooks } from '../api/books'
import BookCard from '../components/BookCard'
import BookCardSkeleton from '../components/BookCardSkeleton'

const StorePage = () => {
  const [searchTerm, setSearchTerm] = useState('bestsellers')
  const [debouncedSearch, setDebouncedSearch] = useState(searchTerm)
  
  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm) setDebouncedSearch(searchTerm)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchTerm])

  const { data: books, isLoading, isError } = useQuery({
    queryKey: ['books', debouncedSearch],
    queryFn: async () => {
      // Fetch from both to satisfy requirements, then merge and deduplicate by title
      const [googleRes, openLibRes] = await Promise.all([
        fetchGoogleBooks(debouncedSearch),
        fetchOpenLibraryBooks(debouncedSearch)
      ])
      
      const combined = [...googleRes, ...openLibRes]
      // Deduplicate
      const uniqueBooks = combined.filter((book, index, self) => 
        index === self.findIndex((b) => b.title === book.title)
      )
      return uniqueBooks.filter(b => b.cover) // prefer books with covers for aesthetics
    },
    enabled: !!debouncedSearch,
  })

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-col items-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4 text-center">
          Discover Your Next <span className="text-indigo-600">Great Read</span>
        </h1>
        <p className="text-lg text-gray-500 text-center max-w-2xl mb-8">
          Explore millions of titles across genres. Add them to your library or purchase them directly.
        </p>
        
        <div className="relative w-full max-w-xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 border border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm text-lg"
            placeholder="Search by title, author, or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {isError && (
        <div className="text-center text-red-500 py-8 bg-red-50 rounded-2xl border border-red-100">
          <p>Failed to load books. Please try again later.</p>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {isLoading ? (
          Array.from({ length: 10 }).map((_, i) => <BookCardSkeleton key={i} />)
        ) : (
          books?.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        )}
      </div>
      
      {!isLoading && books?.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          No books found for "{debouncedSearch}". Try another search term.
        </div>
      )}
    </motion.div>
  )
}

export default StorePage
