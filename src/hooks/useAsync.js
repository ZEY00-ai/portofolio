import { useCallback, useEffect, useState } from 'react'

// `load` harus fungsi yang tetap (didefinisikan di luar komponen)
export function useAsync(load) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: null }))
    load()
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => setState({ data: null, loading: false, error }))
  }, [load])

  useEffect(() => { reload() }, [reload])

  return { ...state, reload }
}