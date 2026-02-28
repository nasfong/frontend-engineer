import axios from 'axios'
import { MutableRefObject, useCallback, useReducer, useRef } from 'react'
import { FollowType, UseFollowProps } from '../components/profile.type'

type State = {
  page: number
  url: URL | string
  showModal: boolean
  follows: FollowType[]
  loading: boolean
  error?: Error
}

type Action =
  | { type: 'open'; payload: URL | string }
  | { type: 'fetched'; payload: FollowType[] }
  | { type: 'error'; payload: Error }
  | { type: 'stop' }
  | { type: 'finally' }
  | { type: 'close' }

const initialState: State = {
  page: 1,
  url: '',
  showModal: false,
  follows: [],
  loading: false,
  error: undefined,
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'open':
      return {
        ...state,
        url: action.payload,
        loading: true,
        showModal: true,
        error: undefined,
      }
    case 'fetched':
      return {
        ...state,
        loading: false,
        follows: [...state.follows, ...action.payload],
        showModal: true,
        page: state.page + 1,
      }
    case 'stop':
      return { ...state, page: 0 }
    case 'error':
      return { ...initialState, error: action.payload, showModal: false }
    case 'finally':
      return { ...state, loading: false }
    case 'close':
      return { ...initialState }
    default:
      return state
  }
}

export const useFollow = (): UseFollowProps => {
  const [{ page, url, showModal, follows, loading, error }, dispatch] = useReducer(
    reducer,
    initialState,
  )

  const observer = useRef(null) as MutableRefObject<IntersectionObserver | null>

  const handleFollow = useCallback(async (followUrl?: URL | string) => {
    const controller = new AbortController()
    dispatch({ type: 'open', payload: followUrl! })
    try {
      const res = await axios.get(`${followUrl}`, {
        signal: controller.signal,
        params: { page },
      })
      if (res.data.length) {
        dispatch({ type: 'fetched', payload: res.data })
      } else {
        dispatch({ type: 'stop' })
      }
    } catch (error) {
      if (axios.isCancel(error)) return
      dispatch({ type: 'error', payload: error as Error })
    } finally {
      dispatch({ type: 'finally' })
    }
    return () => controller.abort()
  }, [page])

  const handleClose = useCallback(() => dispatch({ type: 'close' }), [])

  const pageRef = useCallback((node: HTMLElement) => {
    if (loading) return
    if (observer.current) observer.current.disconnect()
    observer.current = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting && page && follows.length >= 30) {
        handleFollow(url)
      }
    })
    if (node) observer.current?.observe(node)
  }, [loading, url, page, follows.length, handleFollow])

  return {
    showModal,
    follows,
    loading,
    error,
    handleFollow,
    handleClose,
    pageRef,
  }
}
