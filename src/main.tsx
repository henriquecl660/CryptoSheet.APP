import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { router } from './App'
import './index.css'
import { ToastContainer} from 'react-toastify';

import { RouterProvider } from 'react-router-dom'
import AuthProvider from './contexts/authContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
    <ToastContainer />
  </StrictMode>,
)
