import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'

export default function Protected({ children }) {
  const auth = useAppSelector(s => s.auth)
  const loc = useLocation()
  if (!auth.user) {
    return <Navigate to="/login" state={{ from: loc }} replace />
  }
  return children
}
