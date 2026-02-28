import axios from 'axios'
import { useEffect, useReducer } from 'react'

interface State<T> {
  data?: T
  loading: boolean
  error?: Error
}

type Action<T> =
  | { type: 'loading' }
  | { type: 'fetched'; payload: T }
  | { type: 'error'; payload: Error }
  | { type: 'finally' }

function createReducer<T>() {
  return (state: State<T>, action: Action<T>): State<T> => {
    switch (action.type) {
      case 'loading':
        return { data: undefined, loading: true, error: undefined }
      case 'fetched':
        return { data: action.payload, loading: false, error: undefined }
      case 'error':
        return { data: undefined, loading: false, error: action.payload }
      case 'finally':
        return { ...state, loading: false }
      default:
        return state
    }
  }
}

const initialState = {
  data: undefined,
  loading: false,
  error: undefined,
}

export function useFetch<T>(url: string | URL, id = '') {
  const [{ data, loading, error }, dispatch] = useReducer(
    createReducer<T>(),
    initialState as State<T>,
  )

  useEffect(() => {
    const controller = new AbortController()
    dispatch({ type: 'loading' })
    axios
      .get(`${url}${id ? `/${id}` : ''}`, {
        signal: controller.signal,
        params: { per_page: 100 },
      })
      .then(res => dispatch({ type: 'fetched', payload: res.data }))
      .catch(error => {
        if (axios.isCancel(error)) return
        dispatch({ type: 'error', payload: error })
      })
      .finally(() => dispatch({ type: 'finally' }))

    return () => controller.abort()
  }, [url, id])

  return { data, loading, error }
}
