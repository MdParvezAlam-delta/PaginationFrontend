import './App.css'
import { useEffect } from 'react'
import ImageGrid from './components/ImageGrid/ImageGrid'
import PaginationControls from './components/PaginationControls/PaginationControls'
import useFetchImages from './hooks/useFetchImages'


function App() {
  const { data, loading, error, pageNo, setPageNo, handlePrev, handleNext } = useFetchImages()


  // Add keyboard event listener
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyPress)

    // Cleanup on unmount
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [handlePrev, handleNext])


  return (
    <div>
      {loading && (
        <div className="p-4 text-center">Loading images...</div>
      )}


      {error && (
        <div className="p-4 text-center text-red-600">Error: {error}</div>
      )}


      <ImageGrid data={data} />


      <PaginationControls
        pageNo={pageNo}
        setPageNo={setPageNo}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
      
      {/* Optional: Show keyboard hint */}
      <p className="text-center text-gray-500 text-sm mt-2">
        Press ⬅️ Arrow Left or Arrow Right ➡️ to navigate
      </p>
    </div>
  )
}


export default App