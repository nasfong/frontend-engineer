import { PaletteMode } from '@mui/material'
import { createContext, Dispatch, useContext, useMemo, useReducer } from 'react'

interface State {
  mode: PaletteMode
  menu: boolean
}

type Action =
  | { type: 'mode'; payload: PaletteMode }
  | { type: 'menu'; payload: boolean }

const initialState: State = { mode: 'light', menu: false }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'mode':
      return { ...state, mode: action.payload }
    case 'menu':
      return { ...state, menu: action.payload }
    default:
      return state
  }
}

interface ThemeContextValue {
  mode: PaletteMode
  menu: boolean
  dispatch: Dispatch<Action>
}

const DataContext = createContext<ThemeContextValue>({} as ThemeContextValue)

export const useToggleTheme = () => useContext(DataContext)

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [{ mode, menu }, dispatch] = useReducer(reducer, initialState)

  const value = useMemo(() => ({ mode, menu, dispatch }), [mode, menu])

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}
