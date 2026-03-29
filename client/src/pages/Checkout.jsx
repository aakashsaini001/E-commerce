import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, MapPin, ShieldCheck } from 'lucide-react'
import useCartStore from '../context/cartStore'
import useAuthStore from '../context/authStore'
import BackButton from '../components/BackButton'
import { createOrder, createRazorpayOrder, updateOrderPay } from '../services/api'
import toast from 'react-hot-toast'
import { getFallbackImage } from '../utils/imageUtils'

const Checkout = () => {
  const { items, fetchCart, clearCart, discount, appliedCoupon } = useCartStore()
  const { user } = useAuthStore()
  const navigate = useNavigate()

  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [country, setCountry] = useState('India')
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0);
    if (user) fetchCart()
  }, [user])

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user])

  const subtotal = items.reduce((acc, item) => acc + (item.product?.price || 0) * item.qty, 0)
  const shipping = subtotal > 999 ? 0 : 99
  const tax = Math.round((subtotal - discount) * 0.18)
  const total = subtotal + shipping + tax - discount

  const handleCheckout = async () => {
    if (!address || !city || !postalCode) {
      toast.error('Please fill all shipping fields')
      return
    }
    setProcessing(true)

    try {
      // 1. Create order in DB
      const orderData = {
        orderItems: items.map(item => ({
          product: item.product._id,
          name: item.product.name,
          qty: item.qty,
          image: item.product.images?.[0]?.url || '',
          price: item.product.price,
        })),
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'Razorpay',
        itemsPrice: subtotal,
        taxPrice: tax,
        shippingPrice: shipping,
        totalPrice: total,
      }

      const { data: orderRes } = await createOrder(orderData)
      const orderId = orderRes.order._id

      // 2. Create Razorpay order
      const { data: razorRes } = await createRazorpayOrder({ amount: total })

      // 3. Open Razorpay checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_SVPHYJOk0PvgF6',
        amount: razorRes.order.amount,
        currency: razorRes.order.currency,
        name: 'NextCart 3D',
        description: 'Order Payment',
        order_id: razorRes.order.id,
        handler: async (response) => {
          try {
            await updateOrderPay(orderId, response)
            toast.success('Payment successful!')
            clearCart()
            navigate(`/orders`)
          } catch {
            toast.error('Payment verification failed')
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: {
          color: '#14b8a6',
        },
      }

      // If Razorpay script is loaded and it's a real order
      if (window.Razorpay && !razorRes.order.id.startsWith('order_mock_')) {
        console.log('Opening Razorpay with options:', options);
        try {
          const rzp = new window.Razorpay(options)
          rzp.on('payment.failed', function (response){
            console.error('Razorpay payment failed:', response.error);
            toast.error(`Payment failed: ${response.error.description || response.error.reason}`);
          });
          rzp.open()
        } catch (err) {
          console.error('Error opening Razorpay:', err);
          toast.error('Failed to open payment gateway.');
        }
      } else {
        // Simulate payment for development
        const mockResponse = {
          razorpay_payment_id: `pay_mock_${Date.now()}`,
          razorpay_order_id: razorRes.order.id,
          razorpay_signature: 'mock_signature'
        };
        await updateOrderPay(orderId, mockResponse);
        toast.success('Order placed! (Payment simulated)')
        clearCart()
        navigate('/orders')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed')
    }
    setProcessing(false)
  }

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <BackButton />
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-16"
        >
          <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Transaction Gateway</span>
          <h1 className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter mb-4 leading-none uppercase italic">
            Secure.<span className="text-primary font-light not-italic">Checkout</span>
          </h1>
          <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">Finalize your acquisition within the BuyNext network</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Shipping Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/50 backdrop-blur-md rounded-[2.5rem] border border-white p-10 shadow-xl">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <MapPin className="text-primary" size={24} />
                </div>
                <h2 className="text-2xl font-black text-on-surface uppercase italic tracking-tighter">Shipping Location</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-3 ml-1">Street Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Physical Node Identifier"
                    className="w-full bg-white/50 border border-white focus:border-primary/30 text-on-surface px-6 py-5 rounded-2xl focus:outline-none transition-all text-xs font-bold shadow-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-3 ml-1">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="HUB_LOCATION"
                      className="w-full bg-white/50 border border-white focus:border-primary/30 text-on-surface px-6 py-5 rounded-2xl focus:outline-none transition-all text-xs font-bold shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-3 ml-1">Postal Code</label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="SEC_CODE"
                      className="w-full bg-white/50 border border-white focus:border-primary/30 text-on-surface px-6 py-5 rounded-2xl focus:outline-none transition-all text-xs font-bold shadow-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-3 ml-1">Country</label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-white/50 border border-white focus:border-primary/30 text-on-surface px-6 py-5 rounded-2xl focus:outline-none transition-all text-xs font-bold shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Security Info */}
            <div className="mt-6 flex items-center gap-4 bg-primary/5 rounded-[2rem] border border-primary/10 p-6 px-8">
              <ShieldCheck className="text-primary shrink-0" size={24} />
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-relaxed">Secured with 256-bit encryption protocol. Authorized via Razorpay Gateway.</p>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white p-10 sticky top-32 shadow-2xl">
              <h2 className="text-2xl font-black text-on-surface mb-8 tracking-tighter uppercase italic text-center underline decoration-primary/20 underline-offset-8">Acquisition Summary</h2>

              {/* Items */}
              <div className="space-y-5 mb-8 max-h-56 overflow-y-auto pr-2 custom-scrollbar no-scrollbar">
                {items.map((item, index) => (
                  <div key={item.product?._id || index} className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white rounded-2xl border border-outline-variant/30 overflow-hidden shrink-0 p-2 flex items-center justify-center shadow-sm">
                      <img
                        src={item.product?.images?.[0]?.url || getFallbackImage(item.product?.name, 80, 80)}
                        alt=""
                        onError={(e) => { e.target.onerror = null; e.target.src = getFallbackImage(item.product?.name, 80, 80) }}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-on-surface font-black text-sm truncate uppercase tracking-tighter italic">{item.product?.name}</p>
                      <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest opacity-60">Qty: {item.qty}</p>
                    </div>
                    <span className="text-on-surface font-black text-sm tracking-tighter italic shrink-0">₹{((item.product?.price || 0) * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-outline-variant/30">
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-widest opacity-60">Subtotal</span>
                  <span className="text-on-surface font-black text-base tracking-tighter italic">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-primary">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Delivery</span>
                  <span className="font-black text-base tracking-tighter italic">{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between items-center text-primary">
                    <span className="text-[10px] font-black uppercase tracking-widest italic">Voucher Discount</span>
                    <span className="font-black text-base tracking-tighter italic">-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-widest opacity-60">Taxation (18%)</span>
                  <span className="text-on-surface font-black text-base tracking-tighter italic">₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center pt-6 border-t border-outline-variant/30">
                  <span className="text-on-surface font-black text-[10px] uppercase tracking-[0.2em]">Total Ledger</span>
                  <span className="text-on-surface font-black text-3xl tracking-tighter italic">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={processing || items.length === 0}
                className="w-full mt-10 bg-primary text-on-primary py-6 rounded-full font-black uppercase tracking-[0.3em] text-[10px] transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-4 disabled:opacity-50 hover:scale-[1.02] active:scale-95 group"
              >
                <CreditCard size={18} className="group-hover:rotate-12 transition-transform" /> {processing ? 'Processing Order...' : 'Place Order'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
