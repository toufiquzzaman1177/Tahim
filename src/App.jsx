import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import HomePage from './pages/HomePage'

const AdminRoutes = lazy(() => import('./routes/AdminRoutes'))

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sky-soft">
      <div className="card-surface flex items-center gap-3 rounded-2xl px-6 py-4">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-navy-900 border-t-transparent" />
        <span className="text-sm font-semibold text-navy-900">লোড হচ্ছে...</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin/*" element={<AdminRoutes />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ToastProvider>
    </BrowserRouter>
  )
}
