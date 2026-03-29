import React, { Suspense, useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import BackButton from '../components/BackButton'
import { Star, ShoppingCart, Heart, Minus, Plus, ArrowLeft, Package, Shield, Truck } from 'lucide-react'
import { getProduct, createReview } from '../services/api'
import useCartStore from '../context/cartStore'
import useAuthStore from '../context/authStore'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { getFallbackImage } from '../utils/imageUtils'

// Fallback styling preserved via Tailwind

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  const { addItem } = useCartStore()
  const { user } = useAuthStore()

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getProduct(id)
        setProduct(data.product)
      } catch (err) {
        toast.error('Product not found')
      }
      setLoading(false)
    }
    fetch()
  }, [id])

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login first')
      return
    }
    await addItem(product._id, qty)
    toast.success('Added to cart!')
  }

  const handleReview = async (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login to review')
      return
    }
    try {
      await createReview(id, { rating: reviewRating, comment: reviewComment })
      toast.success('Review submitted!')
      const { data } = await getProduct(id)
      setProduct(data.product)
      setReviewComment('')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Review failed')
    }
  }

  if (loading) return <LoadingSpinner text="Loading product..." />
  if (!product) return <div className="text-center py-20 text-gray-400">Product not found.</div>

  const fallbackImage = getFallbackImage(product.name, 600, 600)
  const imageUrl = product.images?.[activeImage]?.url || fallbackImage

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back and Breadcrumbs */}
        <BackButton />
        <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-10 uppercase tracking-widest">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="opacity-50">/</span>
          <Link to="/products" className="hover:text-primary transition-colors">Collections</Link>
          <span className="opacity-50">/</span>
          <span className="text-on-surface">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white/40 backdrop-blur-xl rounded-[3rem] border border-white overflow-hidden h-[400px] lg:h-[600px] shadow-2xl relative flex items-center justify-center group/viewer">
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,64,223,0.03)_0%,transparent_70%)] pointer-events-none"></div>
              
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={imageUrl} 
                alt={product.name} 
                onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage }}
                className="w-full h-full object-contain p-8 drop-shadow-xl z-10 relative group-hover/viewer:scale-110 transition-transform duration-700 ease-in-out cursor-zoom-in" 
              />
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-4 mt-6 overflow-x-auto pb-4 no-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 shrink-0 rounded-2xl bg-white border-2 overflow-hidden transition-all duration-300 ${activeImage === i ? 'border-primary scale-105 shadow-lg' : 'border-transparent hover:border-primary/30'}`}
                  >
                    <img src={img.url} alt="" onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage }} className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right - Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5 pt-8 lg:pt-20"
          >
            {/* Category & Status */}
            <div className="flex items-center justify-between mb-8">
              <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">
                {product.category}
              </span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-error shadow-[0_0_10px_rgba(239,68,68,0.5)]'}`} />
                <span className={`text-[10px] font-black uppercase tracking-widest ${product.stock > 0 ? 'text-emerald-600' : 'text-error'}`}>
                  {product.stock > 0 ? 'Active Inventory' : 'Depleted'}
                </span>
              </div>
            </div>

            {/* Title & Brand */}
            <h1 className="text-6xl lg:text-7xl font-black text-on-surface mb-4 tracking-tighter leading-none uppercase italic">
              {product.name}
            </h1>
            <p className="text-on-surface-variant font-medium text-sm mb-12 uppercase tracking-[0.4em] opacity-60">{product.brand || 'BuyNext Exclusive'}</p>
            
            {/* Price section */}
            <div className="mb-12 p-10 bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <span className="text-[10px] text-on-surface-variant uppercase tracking-[0.3em] font-black block mb-4 opacity-40 italic">Valuation</span>
              <div className="text-7xl font-black text-on-surface tracking-tighter italic leading-none">₹{product.price?.toLocaleString()}</div>
              
              <div className="flex items-center gap-3 mt-8">
                 <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.ratings || 0) ? "currentColor" : "none"} strokeWidth={i < Math.floor(product.ratings || 0) ? 0 : 2} />
                  ))}
                </div>
                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">{product.ratings?.toFixed(1) || '0.0'} / {product.numReviews} Verdicts</span>
              </div>
            </div>

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="mb-12">
                <span className="text-[10px] text-on-surface-variant uppercase tracking-[0.3em] font-black block mb-6 opacity-40 ml-1">Allocation Size</span>
                <div className="inline-flex items-center bg-white/50 border border-white rounded-full p-2 shadow-inner">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-14 h-14 flex items-center justify-center rounded-full hover:bg-white transition-all text-on-surface-variant hover:text-primary shadow-sm group">
                    <Minus size={18} className="group-active:scale-75 transition-transform" />
                  </button>
                  <span className="px-10 text-on-surface font-black text-xl italic tracking-tighter w-24 text-center">{qty}</span>
                  <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="w-14 h-14 flex items-center justify-center rounded-full hover:bg-white transition-all text-on-surface-variant hover:text-primary shadow-sm group">
                    <Plus size={18} className="group-active:scale-125 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6 mb-16">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-on-surface text-on-primary py-7 rounded-full font-black uppercase tracking-[0.4em] text-[10px] transition-all shadow-2xl shadow-black/10 flex items-center justify-center gap-4 disabled:opacity-20 group"
              >
                <ShoppingCart size={20} className="group-hover:rotate-12 transition-transform" /> Initialize Acquisition
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={async () => {
                  if(!user) return toast.error('Please login');
                  const isAdded = await useAuthStore.getState().toggleWishlist(product._id);
                  toast.success(isAdded ? 'Preserved in Wishlist' : 'Removed from Wishlist');
                }}
                className="w-20 h-20 shrink-0 bg-white border border-white rounded-full flex items-center justify-center transition-all shadow-lg text-on-surface-variant hover:text-red-500 hover:shadow-red-500/10"
              >
                <Heart size={26} strokeWidth={2.5} />
              </motion.button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6 p-8 bg-white/30 backdrop-blur-md rounded-[2.5rem] border border-white mb-12">
              <div className="flex flex-col items-center gap-3 text-center border-r border-outline-variant/30">
                <Truck size={22} className="text-primary" />
                <span className="text-[8px] text-on-surface-variant font-black tracking-[0.2em] uppercase">Global Logistics</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center border-r border-outline-variant/30">
                <Shield size={22} className="text-primary" />
                <span className="text-[8px] text-on-surface-variant font-black tracking-[0.2em] uppercase">Secured Assets</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <Package size={22} className="text-primary" />
                <span className="text-[8px] text-on-surface-variant font-black tracking-[0.2em] uppercase">Verified Source</span>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-outline-variant/20 pt-10">
              <h3 className="text-on-surface font-black mb-6 text-xl tracking-tighter uppercase italic">Specifications</h3>
              <p className="text-on-surface-variant leading-relaxed font-medium text-lg uppercase tracking-tight opacity-70">
                {product.description}
              </p>
            </div>

            {/* Admin Quick Actions */}
            {user?.role === 'admin' && (
              <div className="mt-12 p-8 bg-primary/5 border border-primary/20 rounded-[2rem] flex items-center justify-between">
                <div>
                  <p className="text-primary font-black text-[10px] uppercase tracking-widest mb-1">Administrative Node</p>
                  <p className="text-on-surface-variant text-xs font-medium">Elevated access protocols active</p>
                </div>
                <Link 
                  to="/admin/" 
                  className="bg-primary text-on-primary px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-primary/20"
                >
                  Modify Attributes
                </Link>
              </div>
            )}
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-40"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-center md:text-left">
            <div>
              <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Field Intel</span>
              <h2 className="text-6xl font-black text-on-surface tracking-tighter uppercase italic leading-none">Global.<span className="text-primary font-light not-italic">Verdict</span></h2>
            </div>
            <p className="text-on-surface-variant font-medium text-xs max-w-sm uppercase tracking-widest opacity-60 leading-relaxed md:text-right">A curated log of evaluations from the verified BuyNext network of entities.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Review Form */}
            <div className="lg:col-span-4 self-start">
              <div className="bg-white/60 backdrop-blur-xl rounded-[3rem] border border-white p-10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 -translate-x-1/2" />
                <h3 className="text-2xl font-black text-on-surface mb-8 tracking-tighter uppercase italic">Log Verdict</h3>
                <form onSubmit={handleReview} className="space-y-8 relative z-10">
                  <div>
                    <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-4 ml-1">Satisfaction Index</label>
                    <div className="flex gap-3 bg-white/50 p-4 rounded-[2rem] border border-white/50 justify-center">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setReviewRating(s)}
                          className="transition-all hover:scale-125"
                        >
                          <Star size={28} fill={s <= reviewRating ? '#0040df' : 'none'} strokeWidth={s <= reviewRating ? 0 : 2} className={s <= reviewRating ? 'text-primary' : 'text-on-surface-variant/30'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-4 ml-1">Observation Log</label>
                    <textarea
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows={4}
                      required
                      className="w-full bg-white/50 border border-white text-on-surface px-6 py-5 rounded-[2rem] text-xs font-medium focus:outline-none focus:border-primary/30 resize-none shadow-sm placeholder:text-gray-400"
                      placeholder="Input your evaluation protocol..."
                    />
                  </div>
                  <button type="submit" className="w-full bg-on-surface text-on-primary py-6 rounded-full font-black uppercase tracking-[0.3em] text-[10px] transition-all shadow-xl hover:scale-[1.02] active:scale-95">
                    Transmit verdict
                  </button>
                </form>
              </div>
            </div>

            {/* Review List */}
            <div className="lg:col-span-8 space-y-8">
              {product.reviews?.length === 0 ? (
                <div className="text-center py-40 bg-white/30 backdrop-blur-md rounded-[3rem] border border-white flex flex-col items-center border-dashed">
                   <Package size={60} className="text-on-surface-variant/20 mb-6" />
                   <p className="text-on-surface-variant font-black text-[10px] uppercase tracking-[0.4em] opacity-40">Awaiting Primary Intel</p>
                </div>
              ) : (
                product.reviews?.map((review, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/50 backdrop-blur-md rounded-[2.5rem] border border-white p-10 shadow-xl group hover:border-primary/30 transition-all relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    
                    <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-lg font-black text-primary border border-primary/10">
                          {review.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-on-surface font-black text-base tracking-tighter uppercase italic">{review.name}</p>
                          <div className="flex gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} size={12} fill={s <= review.rating ? '#0040df' : 'none'} strokeWidth={s <= review.rating ? 0 : 2} className={s <= review.rating ? 'text-primary' : 'text-on-surface-variant/20'} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] text-on-surface-variant/40 font-black uppercase tracking-widest italic">{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-on-surface-variant text-base leading-relaxed font-medium uppercase tracking-tight opacity-70 relative z-10">{review.comment}</p>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default ProductDetail
