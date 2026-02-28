import axios from 'axios'
import { useCallback, useEffect, useReducer } from 'react'

interface State<T> {
  data?: T
  loading: boolean
  error?: Error
  value: any
}

type Action<T> =
  | { type: 'loading' }
  | { type: 'fetched'; payload: T }
  | { type: 'error'; payload: Error }
  | { type: 'finally' }
  | { type: 'delete'; payload: T[] | any }
  | { type: 'edit'; payload: any }

const initialState = {
  data: undefined,
  loading: false,
  error: undefined,
  value: undefined,
}

function reducer<T>(state: State<T>, action: Action<T>): State<T> {
  switch (action.type) {
    case 'loading':
      return { ...initialState, loading: true }
    case 'fetched':
      return { ...initialState, data: action.payload }
    case 'error':
      return { ...initialState, error: action.payload }
    case 'finally':
      return { ...state, loading: false }
    case 'delete':
      return { ...state, data: action.payload }
    case 'edit':
      return { ...state, value: action.payload }
    default:
      return state
  }
}

export function useFetch2<T>(url: string | URL, id = '') {
  const [{ data, loading, error, value }, dispatch] = useReducer(
    reducer<T>,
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
      .then(res => dispatch({ type: 'fetched', payload: res.data.data }))
      .catch(error => {
        if (axios.isCancel(error)) return
        dispatch({ type: 'error', payload: error })
      })
      .finally(() => dispatch({ type: 'finally' }))

    return () => controller.abort()
  }, [url, id])

  const handleDelete = useCallback(async (_id: string) => {
    try {
      await axios.delete(`/${url}/${_id}`)
      if (Array.isArray(data)) {
        dispatch({ type: 'delete', payload: data.filter((item: any) => item._id !== _id) })
      }
    } catch (error) {
      dispatch({ type: 'error', payload: error as Error })
    }
  }, [url, data])

  const handleEdit = useCallback((formInput: any) => {
    dispatch({ type: 'edit', payload: formInput })
  }, [])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value: val, type, checked } = e.target
    dispatch({
      type: 'edit',
      payload: { ...value, [name]: type === 'checkbox' ? checked : val },
    })
  }, [value])

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!value?._id) return
    try {
      await axios.put(`/todo/${value._id}`, value)
    } catch (error) {
      dispatch({ type: 'error', payload: error as Error })
    }
  }, [value])

  return { data, loading, error, handleDelete, handleEdit, handleSubmit, value, handleChange }
}
