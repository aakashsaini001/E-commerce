import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react'
import useAuthStore from '../context/authStore'
import toast from 'react-hot-toast'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const { login, loading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(email, password)
      toast.success('Welcome back!')
      navigate('/')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="mesh-gradient min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Welcome Back</span>
          <h1 className="text-5xl font-black text-on-surface mb-2 tracking-tighter uppercase italic leading-none">Sign <span className="text-primary font-light not-italic">In</span></h1>
          <p className="text-on-surface-variant font-medium text-xs uppercase tracking-widest mt-4">Sign in to your BuyNext account</p>
        </div>

        <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] border border-white p-10 shadow-2xl relative overflow-hidden group">
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-3 ml-1">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white/50 border border-white focus:border-primary/30 focus:ring-2 focus:ring-primary/20 text-on-surface px-14 py-5 rounded-2xl focus:outline-none transition-all text-xs font-bold font-mono tracking-tight shadow-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-3 ml-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant/40" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-white/50 border border-white focus:border-primary/30 focus:ring-2 focus:ring-primary/20 text-on-surface px-14 py-5 rounded-2xl focus:outline-none transition-all text-xs font-bold font-mono tracking-tight shadow-sm"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant/40 hover:text-on-surface transition-colors">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-on-surface text-on-primary py-6 rounded-full font-black uppercase tracking-[0.3em] text-[10px] transition-all duration-300 ease-in-out shadow-xl shadow-black/10 flex items-center justify-center gap-3 hover:scale-105 active:scale-95 disabled:opacity-50 mt-4 group cursor-pointer"
            >
              {loading ? 'Verifying...' : <> Login <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out" /></>}
            </button>
          </form>

          <p className="mt-10 text-center text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
            New Here?{' '}
            <Link to="/register" className="text-primary hover:opacity-70 transition-opacity border-b-2 border-primary/20 pb-0.5">
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
