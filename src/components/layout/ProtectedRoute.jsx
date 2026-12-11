import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sky-soft">
        <div className="card-surface flex items-center gap-3 rounded-2xl px-6 py-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-navy-900 border-t-transparent" />
          <span className="text-sm font-semibold text-navy-900">
            অ্যাডমিন সেশন যাচাই করা হচ্ছে...
          </span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
