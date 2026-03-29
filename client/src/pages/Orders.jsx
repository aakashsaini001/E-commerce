import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, ChevronRight } from 'lucide-react'
import { getMyOrders } from '../services/api'
import useAuthStore from '../context/authStore'
import LoadingSpinner from '../components/LoadingSpinner'
import BackButton from '../components/BackButton'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    const load = async () => {
      try {
        const { data } = await getMyOrders()
        setOrders(data.orders || [])
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [user])

  if (loading) return <LoadingSpinner text="Loading orders..." />

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <BackButton />
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Archive Services</span>
          <h1 className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter mb-4 leading-none uppercase italic">
            Order.<span className="text-primary font-light not-italic">Ledger</span>
          </h1>
          <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">Audit of your {orders.length} transaction{orders.length !== 1 ? 's' : ''} in the BuyNext network</p>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-40 bg-white/40 backdrop-blur-md rounded-[3rem] border border-white shadow-xl"
          >
            <Package size={80} className="text-on-surface-variant mx-auto mb-8 opacity-20" />
            <h2 className="text-4xl font-black text-on-surface mb-2 tracking-tighter uppercase italic">No Transactions Identified</h2>
            <p className="text-on-surface-variant mb-10 max-w-xs mx-auto font-medium">Your global transaction history is currently empty.</p>
            <Link to="/products" className="bg-primary text-on-primary px-12 py-5 rounded-full font-black uppercase tracking-widest text-[10px] transform hover:scale-105 transition-all shadow-xl shadow-primary/20">
              Initiate Protocols
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/50 backdrop-blur-md rounded-[2.5rem] border border-white p-10 group hover:border-primary/40 transition-all shadow-xl relative overflow-hidden"
              >
                {/* Subtle Interactive Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                      <Package size={32} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-[10px] font-mono font-black uppercase tracking-[0.2em] mb-2 opacity-60">TXN_NODE_{order._id?.slice(-8).toUpperCase()}</p>
                      <p className="text-on-surface text-lg font-black uppercase tracking-tight italic">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${
                      order.orderStatus === 'Delivered' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' :
                      order.orderStatus === 'Shipped' ? 'bg-primary/10 text-primary border-primary/20' :
                      order.orderStatus === 'Cancelled' ? 'bg-error/10 text-error border-error/20' :
                      'bg-orange-500/10 text-orange-600 border-orange-500/20 shadow-sm'
                    }`}>
                      {order.orderStatus}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 mb-10 overflow-x-auto pb-6 custom-scrollbar no-scrollbar">
                  {order.orderItems?.map((item, j) => (
                    <div key={j} className="relative group/img shrink-0">
                      <div className="w-24 h-24 bg-white rounded-[2rem] border border-outline-variant/30 overflow-hidden group-hover/img:border-primary/50 transition-colors flex items-center justify-center p-3 shadow-sm">
                        <img src={item.image || `https://placehold.co/80x80/f3f3f5/0040df?text=NOD`} alt="" className="max-w-full max-h-full object-contain opacity-90 group-hover/img:opacity-100 group-hover/img:scale-110 transition-transform duration-700" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-on-surface text-on-primary text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                        {item.qty}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-end justify-between border-t border-outline-variant/20 pt-8 mt-auto">
                  <div>
                    <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] mb-2 opacity-40">Settlement Amount</p>
                    <p className="text-on-surface text-4xl font-black tracking-tighter italic">₹{order.totalPrice?.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] ${order.isPaid ? 'text-emerald-600' : 'text-primary animate-pulse'}`}>
                      <div className={`w-2 h-2 rounded-full ${order.isPaid ? 'bg-emerald-500' : 'bg-primary shadow-[0_0_10px_rgba(0,64,223,0.5)]'}`} />
                      {order.isPaid ? 'Secured' : 'Await Payment'}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
