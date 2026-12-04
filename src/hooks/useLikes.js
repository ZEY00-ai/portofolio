import { useEffect, useRef, useState } from 'react'
import { getLikes, toggleLike } from '../services/portfolioService.js'

export function useLikes() {
  const [likes, setLikes] = useState({})
  const [error, setError] = useState(false)
  const busy = useRef(new Set()) // cegah klik ganda saat request berjalan

  useEffect(() => {
    getLikes().then(setLikes).catch(() => setError(true))
  }, [])

  const toggle = async (id) => {
    if (busy.current.has(id)) return
    busy.current.add(id)
    try {
      const next = await toggleLike(id)
      setLikes((prev) => ({ ...prev, [id]: next }))
      setError(false)
    } catch {
      setError(true)
    } finally {
      busy.current.delete(id)
    }
  }

  return { likes, error, toggle }
}