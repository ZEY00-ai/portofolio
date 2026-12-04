import { useCallback, useEffect, useState } from 'react'
import { getProjects } from '../services/portfolioService.js'

export function useProjects() {
  const [state, setState] = useState({ data: [], loading: true, error: false })

  const load = useCallback(async () => {
    setState({ data: [], loading: true, error: false })
    try {
      setState({ data: await getProjects(), loading: false, error: false })
    } catch {
      setState({ data: [], loading: false, error: true })
    }
  }, [])

  useEffect(() => { load() }, [load])

  return { ...state, reload: load }
}