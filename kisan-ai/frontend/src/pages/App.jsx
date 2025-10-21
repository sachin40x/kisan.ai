import { Outlet, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { registerFcm } from '../firebase-messaging-init'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { logout } from '../store/slices/authSlice'

export default function App() {
  const auth = useAppSelector(s => s.auth)
  const dispatch = useAppDispatch()
  const loc = useLocation()
  useEffect(() => { registerFcm() }, [])
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-green-700 text-white p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Kisan.ai</h1>
        <nav className="space-x-4">
          <Link className={linkCls(loc.pathname === '/')} to="/">Dashboard</Link>
          <Link className={linkCls(loc.pathname === '/ar')} to="/ar">AR Inventory</Link>
          {auth.user ? (
            <button className="ml-4 bg-white/10 px-3 py-1 rounded" onClick={() => dispatch(logout())}>Logout</button>
          ) : (
            <Link className="ml-4" to="/login">Login</Link>
          )}
        </nav>
      </header>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <footer className="p-4 text-center text-sm text-gray-500">© {new Date().getFullYear()} Kisan.ai</footer>
    </div>
  )
}

function linkCls(active) {
  return `px-3 py-1 rounded ${active ? 'bg-green-900 text-white' : 'hover:bg-green-800/50'}`
}
