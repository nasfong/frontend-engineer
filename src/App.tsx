import { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Loading from './components/Loading'
import { DataProvider } from './hooks/useToggleTheme'
import AppRoutes from './routes/Routes'

interface AppProps {
  basename: string
}

function App({ basename }: AppProps) {
  return (
    <Suspense fallback={<Loading />}>
      <BrowserRouter basename={basename}>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </BrowserRouter>
    </Suspense>
  )
}

export default App
