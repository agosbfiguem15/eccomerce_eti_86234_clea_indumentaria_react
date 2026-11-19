import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import OrderProvider from './services/context/OrderProvider.jsx'
import { UserProvider } from './services/context/UserProvider.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <UserProvider>
      <OrderProvider>
        <App />
      </OrderProvider>
      </UserProvider>
    </StrictMode>
  </BrowserRouter>
)
