import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Heart, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../context/authStore'
import useCartStore from '../context/cartStore'
import API from '../services/api'
import toast from 'react-hot-toast'
import LoadingSpinner from '../components/LoadingSpinner'
import { getFallbackImage } from '../utils/imageUtils'

const Wishlist = () => {
  const { user } = useAuthStore()
  const { addItem } = useCartStore()
  const navigate = useNavigate()
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    fetchWishlist()
  }, [user])

  const fetchWishlist = async () => {
    try {
      const { data } = await API.get('/auth/me')
      setWishlist(data.data?.wishlist || [])
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  const removeFromWishlist = async (productId) => {
    try {
      await API.post(`/auth/wishlist/remove`, { productId })
      setWishlist(wishlist.filter(p => p._id !== productId))
      toast.success('Removed from wishlist')
    } catch {
      // Fallback — just remove locally
      setWishlist(wishlist.filter(p => p._id !== productId))
    }
  }

  const moveToCart = async (product) => {
    await addItem(product._id, 1)
    toast.success('Moved to cart!')
  }

  if (loading) return <LoadingSpinner text="Loading wishlist..." />

  return (
    <div className="min-h-screen py-8 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-white mb-2">Wishlist</h1>
          <p className="text-gray-400 mb-8">{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</p>
        </motion.div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="text-gray-700 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Your wishlist is empty</h2>
            <p className="text-gray-400 mb-6">Save items you love for later.</p>
            <Link to="/products" className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-3 rounded-xl font-medium transition">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {wishlist.map((product, i) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-dark-card rounded-2xl border border-gray-800 p-5 flex gap-5 items-center"
              >
                <Link to={`/product/${product._id}`} className="shrink-0">
                  <img
                    src={product.images?.[0]?.url || getFallbackImage(product.name, 80, 80)}
                    alt={product.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = getFallbackImage(product.name, 80, 80) }}
                    className="w-20 h-20 rounded-xl object-cover bg-gray-900"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${product._id}`} className="text-white font-semibold hover:text-primary-400 transition truncate block">{product.name}</Link>
                  <p className="text-primary-400 text-sm mt-0.5">{product.category}</p>
                  <p className="text-white font-bold text-lg mt-1">₹{product.price?.toLocaleString()}</p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button onClick={() => moveToCart(product)} className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg text-xs font-medium transition">
                    Move to Cart
                  </button>
                  <button onClick={() => removeFromWishlist(product._id)} className="p-2 text-gray-500 hover:text-red-400 transition self-center">
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
