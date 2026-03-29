import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Star, Heart, Plus } from 'lucide-react'
import useCartStore from '../context/cartStore'
import useAuthStore from '../context/authStore'
import toast from 'react-hot-toast'
import { getFallbackImage } from '../utils/imageUtils'

const ProductCard = ({ product, index = 0 }) => {
  const { addItem } = useCartStore()
  const { user } = useAuthStore()

  const handleAddToCart = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) {
      toast.error('Please login to add items to cart')
      return
    }
    await addItem(product._id, 1)
    toast.success('Added to cart!')
  }

  const handleToggleWishlist = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) {
      toast.error('Please login to use wishlist')
      return
    }
    const isAdded = await useAuthStore.getState().toggleWishlist(product._id)
    if (isAdded) toast.success('Added to wishlist')
    else toast.success('Removed from wishlist')
  }

  const isInWishlist = user?.wishlist?.includes(product._id)
  const fallbackImage = getFallbackImage(product.name, 400, 533)
  const imageUrl = product.images?.[0]?.url || fallbackImage

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low mb-6 shadow-sm hover:shadow-xl transition-all duration-500">
          <img 
            src={imageUrl} 
            alt={product.name} 
            onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
          
          {/* Top Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button 
              onClick={handleToggleWishlist}
              className={`w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white active:scale-90 ${isInWishlist ? 'text-primary' : 'text-on-surface-variant'}`}
            >
              <Heart size={20} fill={isInWishlist ? 'currentColor' : 'none'} strokeWidth={1.5} />
            </button>
          </div>

          {/* Bottom Badge */}
          {product.stock <= 5 && product.stock > 0 && (
            <div className="absolute bottom-4 left-4 bg-primary text-on-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-primary/20">
              Limited
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute bottom-4 left-4 bg-error text-on-error text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Sold Out
            </div>
          )}

          {/* Add to Cart Floating Button */}
          <button 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="absolute bottom-4 right-4 w-12 h-12 bg-on-surface text-surface-container-lowest rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all hover:scale-110 active:scale-90 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={24} strokeWidth={2.5} />
          </button>
        </div>

        <div className="space-y-1 px-1">
          <h3 className="font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1 tracking-tight">
            {product.name}
          </h3>
          <p className="text-xs text-on-surface-variant font-medium uppercase tracking-[0.15em]">
            {product.category}
          </p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xl font-black text-on-surface tracking-tighter italic">₹{product.price?.toLocaleString()}</span>
            <div className="flex items-center gap-1 opacity-60">
              <Star size={12} className="text-primary" fill="currentColor" />
              <span className="text-[11px] font-bold text-on-surface">{product.ratings?.toFixed(1) || '0.0'}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
