import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Book, Library, Search, ShoppingCart } from 'lucide-react'
import useCartStore from './store/useCartStore'
import useLibraryStore from './store/useLibraryStore'
import StorePage from './pages/StorePage'
import LibraryPage from './pages/LibraryPage'

const SyncTabs = () => {
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'bookstore-cart') {
        useCartStore.persist.rehydrate()
      }
      if (e.key === 'bookstore-library') {
        useLibraryStore.persist.rehydrate()
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])
  return null
}

const Navbar = () => {
  const cartItems = useCartStore(state => state.items)
  
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Book className="h-8 w-8 text-indigo-600" />
              <span className="font-bold text-xl tracking-tight text-gray-900">Book store</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors">
              <Search className="h-5 w-5" />
              <span className="font-medium">Store</span>
            </Link>
            <Link to="/library" className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors">
              <Library className="h-5 w-5" />
              <span className="font-medium">My Library</span>
            </Link>
            <div className="relative cursor-pointer flex items-center text-gray-600 hover:text-indigo-600 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {cartItems.length}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <SyncTabs />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<StorePage />} />
            <Route path="/library" element={<LibraryPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
