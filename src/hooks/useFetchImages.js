import { useState, useEffect, useCallback } from 'react'
import { buildImagesUrl } from '../utils/api'

export default function useFetchImages(initialPage = 1, limit = 9) {
  const [data, setData] = useState([])
  const [pageNo, setPageNo] = useState(initialPage)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getImages = useCallback(
    async (p = pageNo) => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(buildImagesUrl(p, limit))
        const json = await res.json()
        setData(json)
      } catch (err) {
        setError(err?.message ?? String(err))
      } finally {
        setLoading(false)
      }
    },
    [limit, pageNo]
  )

  useEffect(() => {
    getImages(pageNo)
  }, [getImages, pageNo])

  const handlePrev = () => setPageNo((p) => Math.max(1, p - 1))
  const handleNext = () => setPageNo((p) => p + 1)

  return { data, loading, error, pageNo, setPageNo, handlePrev, handleNext }
}
