import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { Provider } from 'react-redux'
import Store from './Store/Store.tsx'
import { CookiesProvider } from 'react-cookie'

 
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CookiesProvider>
    <Provider store={Store}>
      <App/>
    </Provider>
      </CookiesProvider> 
  </StrictMode>,
)
