import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { loginWithEmail } from '../store/slices/authSlice'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useAppDispatch()
  const { status, error } = useAppSelector(s => s.auth)

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Login</h2>
      <form onSubmit={(e) => { e.preventDefault(); dispatch(loginWithEmail({ email, password })) }} className="space-y-3">
        <input className="w-full border rounded px-3 py-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="w-full border rounded px-3 py-2" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="w-full bg-green-700 text-white py-2 rounded" disabled={status==='loading'}>
          {status==='loading' ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      {error && <p className="text-red-600 text-sm mt-2">{String(error)}</p>}
    </div>
  )
}
