const BookCardSkeleton = () => {
  return (
    <div className="flex flex-col bg-white rounded-2xl p-4 shadow-sm border border-gray-100 animate-pulse">
      <div className="aspect-[2/3] w-full bg-gray-200 rounded-xl mb-4"></div>
      <div className="flex-grow flex flex-col gap-2">
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="mt-auto flex justify-between">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  )
}

export default BookCardSkeleton
