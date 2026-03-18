import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '../../context/authStore'

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/admin')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-900 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200" alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 flex flex-col justify-end p-16">
          <Link to="/" className="font-display text-4xl text-cream-50 tracking-widest mb-4">
            LUXE<span className="text-gold">.</span>
          </Link>
          <p className="font-accent italic text-cream-50/60 text-xl">"Crafting timeless spaces that<br />tell your story."</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-10">
            <Link to="/" className="font-display text-3xl text-cream-50 tracking-widest">
              LUXE<span className="text-gold">.</span>
            </Link>
          </div>

          <p className="label-sm text-gold mb-2">Studio Admin</p>
          <h1 className="font-display text-4xl text-cream-50 font-light mb-10">Sign In</h1>

          <form onSubmit={submit} className="space-y-8">
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-cream-50/50 mb-3 block">Email</label>
              <input name="email" type="email" value={form.email} onChange={handle} required
                className="w-full bg-cream-50/5 border border-cream-50/10 focus:border-gold outline-none px-4 py-4 font-body text-sm text-cream-50 placeholder-cream-50/30 transition-colors"
                placeholder="admin@luxeinteriors.com" />
            </div>
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-cream-50/50 mb-3 block">Password</label>
              <div className="relative">
                <input name="password" type={showPw ? 'text' : 'password'} value={form.password} onChange={handle} required
                  className="w-full bg-cream-50/5 border border-cream-50/10 focus:border-gold outline-none px-4 py-4 pr-12 font-body text-sm text-cream-50 placeholder-cream-50/30 transition-colors"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-cream-50/40 hover:text-gold transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-4 bg-gold text-cream-50 font-body text-xs tracking-widest uppercase hover:bg-gold-dark transition-colors disabled:opacity-60">
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-cream-50/10">
            <p className="font-body text-xs text-cream-50/30 text-center">
              Demo: admin@luxeinteriors.com / Admin@123
            </p>
          </div>
          <Link to="/" className="block text-center mt-6 font-body text-xs text-cream-50/30 hover:text-gold transition-colors tracking-widest">
            ← Back to Website
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
