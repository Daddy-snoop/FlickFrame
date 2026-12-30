import {useState, useEffect} from 'react'
import {sanitizeRatings} from '../utils/movies.js'
const STORAGE_KEY = 'flickframe-ratings-v1'
export default function useRatings() {
  const [ratings, setRatings] = useState(() => {
    try { return sanitizeRatings(JSON.parse(localStorage.getItem(STORAGE_KEY))) }
    catch { return {} }
  })
  const [storageAvailable, setStorageAvailable] = useState(true)
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings)) }
    catch { setStorageAvailable(false) }
  }, [ratings])
  function rateMovie(id, value) {
    if (!Number.isInteger(value) || value < 1 || value > 5) return
    setRatings(current => ({...current, [id]:value}))
  }
  function clearRating(id) {
    setRatings(current => {const next = {...current}; delete next[id]; return next})
  }
  return {ratings, rateMovie, clearRating, storageAvailable}
}