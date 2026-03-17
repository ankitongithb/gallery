import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import Spinner from '../components/Spinner'

export default function LoginPage() {
  const { loginUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await loginUser(form)
      toast.success('Welcome back to SecureVault!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative layered glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-violet-800/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] bg-blue-800/15 rounded-full blur-[100px] pointer-events-none animate-float" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEgMWgyMHYyMEgxem0xOCAxOEgyVjJoMTh2MTh6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=')] opacity-20 pointer-events-none mask-image-radial-gradient"></div>

      <div className="w-full max-w-[420px] relative z-10 animate-slide-up">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-primary-500 blur-xl opacity-50 animate-glow"></div>
            <div className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center relative shadow-2xl shadow-primary-500/40">
              <ShieldCheck className="text-white w-10 h-10" strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-400 tracking-tight">
            SecureVault
          </h1>
          <p className="text-primary-200/70 mt-3 font-medium tracking-wide">Enter your personal sanctuary</p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-[32px] p-8 sm:p-10 shadow-2xl shadow-black/50 border-white/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-400 transition-colors" size={20} strokeWidth={1.5} />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="input-field pl-12 py-3.5 bg-dark-900/50 hover:bg-dark-900/80 focus:bg-dark-900 border-white/5 focus:border-primary-500/50 rounded-2xl transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2.5 ml-1 mr-1">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Password</label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-400 transition-colors" size={20} strokeWidth={1.5} />
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="input-field pl-12 py-3.5 bg-dark-900/50 hover:bg-dark-900/80 focus:bg-dark-900 border-white/5 focus:border-primary-500/50 rounded-2xl transition-all tracking-widest"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white font-semibold shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] hover:shadow-[0_0_60px_-15px_rgba(99,102,241,0.7)] transition-all duration-300 active:scale-[0.98] mt-8 group"
            >
              {loading ? <Spinner size="sm" /> : (
                <>
                  <span className="tracking-wide">Unlock Vault</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-8 border-t border-white/5 pt-6">
            New to SecureVault?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors hover:underline underline-offset-4">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
