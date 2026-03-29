import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react'
import useCartStore from '../context/cartStore'
import useAuthStore from '../context/authStore'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { validateCoupon } from '../services/api'
import BackButton from '../components/BackButton'
import { getFallbackImage } from '../utils/imageUtils'

const Cart = () => {
  const { items, loading, fetchCart, removeItem, updateQty, discount, appliedCoupon } = useCartStore()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [couponCode, setCouponCode] = React.useState('')
  const [isApplying, setIsApplying] = React.useState(false)

  useEffect(() => {
    if (user) fetchCart()
  }, [user])

  const handleApplyCoupon = async () => {
    if (!couponCode) return
    setIsApplying(true)
    try {
      const subtotal = items.reduce((acc, i) => acc + (i.product?.price || 0) * i.qty, 0)
      const { data } = await validateCoupon({ code: couponCode, total: subtotal })
      useCartStore.setState({ discount: data.discount, appliedCoupon: data.coupon })
      toast.success('Coupon applied successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid coupon')
    }
    setIsApplying(false)
  }

  const removeCoupon = () => {
    useCartStore.setState({ discount: 0, appliedCoupon: null })
    setCouponCode('')
    toast.success('Coupon removed')
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-500/10 blur-[100px] rounded-full"></div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center relative z-10">
          <ShoppingBag size={80} className="text-gray-800 mx-auto mb-8" />
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Identity Required</h2>
          <p className="text-gray-500 mb-10 max-w-xs mx-auto font-medium">Authentication is necessary to synchronize your cinematic shopping experience.</p>
          <Link to="/login" className="bg-white text-black px-12 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform shadow-2xl">
            Authenticate
          </Link>
        </motion.div>
      </div>
    )
  }

  if (loading) return <LoadingSpinner text="Synchronizing Cart..." />

  const subtotal = items.reduce((acc, item) => {
    const price = item.product?.price || 0
    return acc + price * item.qty
  }, 0)
  const shipping = subtotal > 999 ? 0 : 99
  const tax = Math.round((subtotal - discount) * 0.18)
  const total = subtotal + shipping + tax - discount

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <BackButton />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <span className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4 block">Secured Vault</span>
          <h1 className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter mb-4 leading-none uppercase italic">
            Shopping.<span className="text-primary font-light not-italic">Bag</span>
          </h1>
          <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">{items.length} units detected in your current session</p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-40 bg-white/40 backdrop-blur-md rounded-[3rem] border border-white shadow-xl"
          >
            <ShoppingBag size={80} className="text-on-surface-variant mx-auto mb-8 opacity-20" />
            <h2 className="text-4xl font-black text-on-surface mb-2 tracking-tighter uppercase italic">Your bag is weightless</h2>
            <p className="text-on-surface-variant mb-10 max-w-xs mx-auto font-medium">The collection awaits your selection. Begin your journey.</p>
            <Link to="/products" className="bg-primary text-on-primary px-12 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform inline-flex items-center gap-3 shadow-xl shadow-primary/20">
              <ArrowLeft size={16} /> Explore Collections
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item, index) => {
                  const product = item.product
                  if (!product) return null
                  const fallbackImage = getFallbackImage(product.name, 120, 120)
                  const imageUrl = product.images?.[0]?.url || fallbackImage
                  
                  return (
                    <motion.div
                      key={product._id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="group bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-[2rem] border border-white p-6 flex gap-8 transition-colors relative overflow-hidden"
                    >
                      {/* Interaction Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                      {/* Image Container */}
                      <Link to={`/product/${product._id}`} className="shrink-0 w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden bg-white border border-outline-variant/30 relative flex items-center justify-center p-4">
                        <img src={imageUrl} alt={product.name} onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage }} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                      </Link>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between py-2 relative z-10">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <Link to={`/product/${product._id}`}>
                              <h3 className="text-on-surface font-black text-xl md:text-2xl hover:text-primary transition tracking-tighter uppercase italic">{product.name}</h3>
                            </Link>
                            <button
                              onClick={() => { removeItem(product._id); toast.success('Removed') }}
                              className="p-2 text-on-surface-variant hover:text-error transition-all transform hover:rotate-12"
                            >
                              <Trash2 size={24} strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest">{product.category}</span>
                        </div>

                        <div className="flex items-end justify-between mt-4">
                          <div className="text-2xl font-black text-on-surface tracking-tighter italic">
                            ₹{product.price?.toLocaleString()}
                          </div>

                          <div className="flex items-center bg-white/50 border border-white rounded-2xl overflow-hidden shadow-sm">
                            <button
                              onClick={() => updateQty(product._id, Math.max(1, item.qty - 1))}
                              className="p-3 hover:bg-black/5 transition text-on-surface-variant hover:text-on-surface"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="px-5 text-on-surface text-base font-black min-w-[50px] text-center">{item.qty}</span>
                            <button
                              onClick={() => updateQty(product._id, Math.min(product.stock, item.qty + 1))}
                              className="p-3 hover:bg-black/5 transition text-on-surface-variant hover:text-on-surface"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-4"
            >
              <div className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white p-10 sticky top-32 shadow-2xl">
                <h2 className="text-2xl font-black text-on-surface mb-8 tracking-tighter uppercase italic">Summary</h2>
                
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-bold text-xs uppercase tracking-widest opacity-60">Subtotal</span>
                    <span className="text-on-surface font-black text-lg tracking-tighter italic">₹{subtotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-bold text-xs uppercase tracking-widest opacity-60">Shipping</span>
                    <span className={`font-black text-lg tracking-tighter italic ${shipping === 0 ? 'text-primary' : 'text-on-surface'}`}>
                      {shipping === 0 ? 'Complimentary' : `₹${shipping}`}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between items-center text-primary">
                      <span className="font-black text-[10px] uppercase tracking-widest italic">Voucher Applied</span>
                      <span className="font-black text-lg tracking-tighter italic">-₹{discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-bold text-xs uppercase tracking-widest opacity-60">Tax (18%)</span>
                    <span className="text-on-surface font-black text-lg tracking-tighter italic">₹{tax.toLocaleString()}</span>
                  </div>

                  <div className="pt-6 border-t border-outline-variant/30 flex justify-between items-center">
                    <span className="text-on-surface font-black text-[10px] uppercase tracking-[0.2em]">Estimate</span>
                    <span className="text-on-surface font-black text-4xl tracking-tighter italic">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Coupon Input */}
                <div className="mt-10 pt-8 border-t border-outline-variant/30">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-primary/5 border border-primary/20 p-5 rounded-2xl">
                      <div>
                        <p className="text-[10px] text-primary font-black uppercase tracking-widest mb-1">Voucher Active</p>
                        <p className="text-on-surface font-black text-sm tracking-widest">{appliedCoupon.code}</p>
                      </div>
                      <button onClick={removeCoupon} className="text-[10px] text-on-surface-variant hover:text-on-surface font-black uppercase tracking-tighter">Revoke</button>
                    </div>
                  ) : (
                    <div className="relative group">
                      <input
                        type="text"
                        placeholder="Voucher Code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="w-full bg-white/50 border border-outline-variant/30 focus:border-primary/50 text-on-surface pl-6 pr-24 py-5 rounded-2xl focus:outline-none transition-all text-xs font-black tracking-[0.2em] placeholder:text-gray-400"
                      />
                      <button 
                        onClick={handleApplyCoupon}
                        disabled={isApplying || !couponCode}
                        className="absolute right-2 top-2 bottom-2 bg-on-surface text-on-primary px-5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all disabled:opacity-20"
                      >
                        {isApplying ? '...' : 'Claim'}
                      </button>
                    </div>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/checkout')}
                  className="w-full mt-10 bg-primary text-on-primary py-6 rounded-full font-black uppercase tracking-[0.3em] text-[10px] transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group"
                >
                  Checkout <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
