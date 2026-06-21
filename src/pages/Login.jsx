import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = () => {
    setError('')
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      if (email === 'auditor@gov.in' && password === 'admin123') {
        navigate('/dashboard')
      } else {
        setError('Invalid credentials. Use auditor@gov.in / admin123')
        setLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] flex flex-col items-center justify-center px-4">

      {/* Government Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-14 h-14 bg-[#1B2A4A] rounded-full flex items-center justify-center text-white text-2xl font-bold">🌿</div>
          <div className="text-left">
            <p className="text-xs text-gray-500 uppercase tracking-widest">Government of India</p>
            <h1 className="text-xl font-bold text-[#1B2A4A]">Carbon Foods Registry</h1>
            <p className="text-xs text-gray-500">Ministry of Environment & Climate</p>
          </div>
        </div>
      </div>

      {/* Login Card */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-[#1B2A4A] mb-1">Government Portal</h2>
        <p className="text-sm text-gray-500 mb-6">Authorized personnel only</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
            ⚠️ {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Official Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="auditor@gov.in"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#005EA2]"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#005EA2]"
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-[#005EA2] hover:bg-[#1B2A4A] text-white font-semibold py-3 rounded-lg transition-all duration-200 text-sm"
        >
          {loading ? 'Verifying...' : 'Login to Dashboard'}
        </button>

        <div className="mt-4 bg-blue-50 rounded-lg px-4 py-3 text-xs text-blue-700">
          <strong>Demo credentials:</strong><br />
          Email: auditor@gov.in<br />
          Password: admin123
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-6">© 2026 Carbon Foods Registry — Government of India</p>
    </div>
  )
}