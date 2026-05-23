export const fetchOpenLibraryBooks = async (query) => {
  if (!query) return []
  try {
    const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&fields=key,title,author_name,cover_i,number_of_pages_median&limit=20`)
    if (!res.ok) throw new Error('Network response was not ok')
    const data = await res.json()
    
    return (data.docs || []).map(doc => ({
      id: doc.key,
      title: doc.title,
      author: doc.author_name ? doc.author_name[0] : 'Unknown Author',
      cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null,
      pages: doc.number_of_pages_median || 300 // default fallback for spine math
    }))
  } catch (error) {
    console.error("Error fetching from Open Library:", error)
    return []
  }
}

export const fetchGoogleBooks = async (query) => {
  if (!query) return []
  try {
    const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20`)
    if (!res.ok) throw new Error('Network response was not ok')
    const data = await res.json()
    
    return (data.items || []).map(item => ({
      id: item.id,
      title: item.volumeInfo.title,
      author: item.volumeInfo.authors ? item.volumeInfo.authors[0] : 'Unknown Author',
      cover: item.volumeInfo.imageLinks ? item.volumeInfo.imageLinks.thumbnail.replace('http:', 'https:') : null,
      pages: item.volumeInfo.pageCount || 300 // default fallback
    }))
  } catch (error) {
    console.error("Error fetching from Google Books:", error)
    return []
  }
}
