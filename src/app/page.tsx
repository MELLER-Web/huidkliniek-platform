'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'lisa@example.com' && password === 'demo123') {
      localStorage.setItem('loggedIn', 'true')
      router.push('/dashboard')
    } else if (email === 'joyce@example.com' && password === 'admin123') {
      localStorage.setItem('loggedIn', 'admin')
      router.push('/admin')
    } else {
      setError('Ongeldige inloggegevens')
    }
  }

  return (
    <div className="min-h-screen bg-brand-light flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-white text-2xl font-serif font-bold">HP</span>
          </div>
          <h1 className="text-2xl font-serif text-brand-dark">Huidkliniek Parkstad</h1>
          <p className="text-brand-brown/60 mt-1 text-sm">Jouw persoonlijke huidplatform</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="card space-y-4">
          <div>
            <label className="block text-sm text-brand-brown mb-1">E-mailadres</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-light/50 focus:outline-none focus:ring-2 focus:ring-brand-gold/30 text-brand-dark"
              placeholder="lisa@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-brand-brown mb-1">Wachtwoord</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-light/50 focus:outline-none focus:ring-2 focus:ring-brand-gold/30 text-brand-dark"
              placeholder="demo123"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" className="btn-primary w-full">
            Inloggen
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className="text-xs text-brand-brown/40">Demo: lisa@example.com / demo123</p>
          <p className="text-xs text-brand-brown/40">Admin: joyce@example.com / admin123</p>
        </div>
      </div>
    </div>
  )
}
