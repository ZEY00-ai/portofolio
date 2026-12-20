import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App.jsx'
import GlobalError from './components/error/GlobalError.jsx'
import ErrorBoundary from './components/error/ErrorBoundary.jsx'
import NotFound from './components/error/NotFound.jsx'
import './index.css'

// Kode admin baru diunduh saat /admin dibuka
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalError>
      <BrowserRouter>
        <ErrorBoundary>
          <Suspense fallback={<p role="status" className="p-6 text-center">Memuat…</p>}>
            <Routes>
              <Route path="/" element={<App />} />
              <Route path="/admin/*" element={<AdminApp />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>
    </GlobalError>
  </StrictMode>,
)