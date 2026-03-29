import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, Users, ShoppingCart, Plus, Edit, Trash2,
  TrendingUp, DollarSign, Bell, Search, ChevronDown, CreditCard, Activity,
  AlertCircle
} from 'lucide-react'
import API, { getProducts, createProduct, updateProduct, deleteProduct, getUsers, getOrders, updateOrderDeliver, getStats } from '../services/api'
import useAuthStore from '../context/authStore'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts'
import { getFallbackImage } from '../utils/imageUtils'

// Reusable Components
const SideLink = ({ to, icon: Icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
      active
        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
        : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50/50'
    }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'text-gray-400'} />
    {label}
  </Link>
)

const EmptyState = ({ icon: Icon, title, desc }) => (
  <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-gray-50/50 rounded-2xl border border-gray-100/50 h-full">
    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 text-gray-400 shadow-sm border border-gray-100">
      <Icon size={32} />
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
    <p className="text-sm text-gray-500 font-medium">{desc}</p>
  </div>
)

const DashboardCard = ({ label, value, icon: Icon, colorClass, bgClass }) => (
  <motion.div
    whileHover={{ y: -4 }}
    transition={{ duration: 0.3 }}
    className="bg-white rounded-[1.5rem] border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-all"
  >
    <div className="flex justify-between items-start mb-6">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bgClass} ${colorClass}`}>
        <Icon size={28} />
      </div>
    </div>
    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
    <h3 className="text-4xl font-black text-gray-900 tracking-tighter">{value}</h3>
  </motion.div>
)

// OVERVIEW TAB
const Overview = () => {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [usersCount, setUsersCount] = useState({ total: 0, active: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, ordersRes, usersRes] = await Promise.all([
          getStats(),
          getOrders(),
          getUsers()
        ])
        setStats(statsRes.data)
        setRecentOrders(ordersRes.data.orders?.slice(0, 5) || [])
        setUsersCount({
          total: usersRes.data.data?.length || 0,
          active: usersRes.data.data?.filter(u => u.role !== 'admin').length || 0
        })
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [])

  if (loading || !stats) return <LoadingSpinner />

  const pendingPayments = recentOrders.filter(o => !o.isPaid).length;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Dashboard Overview</h2>
          <p className="text-gray-500 font-medium text-sm mt-1">Welcome back. Here's what's happening today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          label="Total Revenue" 
          value={`₹${stats.revenue.totalRevenue?.toLocaleString() || 0}`} 
          icon={DollarSign} 
          colorClass="text-blue-600" 
          bgClass="bg-blue-50" 
        />
        <DashboardCard 
          label="Orders Today" 
          value={recentOrders.length || 0} 
          icon={ShoppingCart} 
          colorClass="text-emerald-600" 
          bgClass="bg-emerald-50" 
        />
        <DashboardCard 
          label="Total Users" 
          value={usersCount.total} 
          icon={Users} 
          colorClass="text-purple-600" 
          bgClass="bg-purple-50" 
        />
        <DashboardCard 
          label="Pending Payments" 
          value={pendingPayments} 
          icon={Activity} 
          colorClass="text-orange-600" 
          bgClass="bg-orange-50" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[1.5rem] border border-gray-100 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black text-gray-900 tracking-tight">Revenue Analytics</h3>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.monthlySales}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="_id" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} dy={10} tickFormatter={val => val.split('-')[2] || val} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} dx={-10} tickFormatter={val => `₹${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #f3f4f6', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', padding: '12px 16px' }}
                  itemStyle={{ color: '#2563eb', fontWeight: '900', fontSize: '16px' }}
                  labelStyle={{ color: '#6b7280', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="total" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[1.5rem] border border-gray-100 p-8 shadow-sm flex flex-col">
          <h3 className="text-lg font-black text-gray-900 mb-6 tracking-tight">Recent Orders</h3>
          {recentOrders.length === 0 ? (
            <EmptyState icon={Package} title="No Orders Yet" desc="When customers place orders, they will appear here." />
          ) : (
            <div className="space-y-4 flex-1">
              {recentOrders.map((order) => (
                <motion.div 
                  whileHover={{ scale: 1.02, backgroundColor: '#f9fafb' }}
                  key={order._id} 
                  className="flex items-center justify-between p-4 rounded-2xl border border-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-[1rem] bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                      {order.user?.name?.charAt(0) || 'G'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{order.user?.name || 'Guest User'}</p>
                      <p className="text-xs text-gray-500 font-mono font-medium">{order._id.slice(-8)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-gray-900">₹{order.totalPrice?.toLocaleString()}</p>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-widest inline-block mt-1 ${order.isPaid ? 'bg-emerald-100/50 text-emerald-700' : 'bg-orange-100/50 text-orange-700'}`}>
                      {order.isPaid ? 'Paid' : 'Pending'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          {recentOrders.length > 0 && <Link to="/admin/orders" className="mt-8 text-sm font-bold text-blue-600 hover:text-blue-700 w-full text-center bg-blue-50/50 py-3 rounded-xl transition-colors">View all orders</Link>}
        </div>
      </div>
    </div>
  )
}

// PRODUCTS MANAGEMENT
const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'Electronics', brand: '', stock: '',
    images: [{ public_id: 'placeholder', url: '' }],
    model3D: { url: '' }
  })

  // [Omitted functions for brevity... same as previous, just updated styles]
  const fetchAll = async () => {
    setLoading(true)
    try {
      const { data } = await getProducts({})
      setProducts(data.products)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  useEffect(() => { fetchAll() }, [])

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setIsUploading(true)
    const formData = new FormData()
    formData.append('image', file)
    try {
      const { data } = await API.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setForm({ ...form, images: [{ public_id: data.public_id, url: data.url }] })
      toast.success('Image uploaded!')
    } catch (err) {
      console.error(err)
      toast.error('Upload failed')
    }
    setIsUploading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      }
      if (editId) {
        await updateProduct(editId, payload)
        toast.success('Product updated!')
      } else {
        await createProduct(payload)
        toast.success('Product created!')
      }
      setShowForm(false)
      setEditId(null)
      setForm({ name: '', description: '', price: '', category: 'Electronics', brand: '', stock: '', images: [{ public_id: 'placeholder', url: '' }], model3D: { url: '' } })
      fetchAll()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      brand: product.brand || '',
      stock: product.stock,
      images: product.images?.length ? product.images : [{ public_id: 'placeholder', url: '' }],
      model3D: product.model3D || { url: '' }
    })
    setEditId(product._id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      toast.success('Product deleted')
      fetchAll()
    } catch (err) {
      toast.error('Delete failed')
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Products Inventory</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ name: '', description: '', price: '', category: 'Electronics', brand: '', stock: '', images: [{ public_id: 'placeholder', url: '' }], model3D: { url: '' } }) }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-bold transition flex items-center gap-2 shadow-lg shadow-blue-600/20"
        >
          <Plus size={18} /> Add Product
        </motion.button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-[1.5rem] border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
              <input type="text" placeholder="Product Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full" />
              <input type="text" placeholder="Brand" value={form.brand} onChange={(e) => setForm({...form, brand: e.target.value})} required className="bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full" />
              <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required className="bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full" />
              <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({...form, stock: e.target.value})} required className="bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full" />
              
              <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full appearance-none">
                {['Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home', 'Gaming Components', 'Other'].map(c => <option key={c}>{c}</option>)}
              </select>

              <div className="flex gap-3">
                <input type="text" placeholder="Image URL (Auto)" value={form.images[0]?.url || ''} readOnly className="flex-1 bg-gray-50 border border-gray-200 text-gray-500 px-4 py-3 rounded-xl font-medium focus:outline-none w-full truncate" />
                <label className="bg-white border border-gray-200 hover:border-blue-600 hover:text-blue-600 text-gray-700 px-5 py-3 rounded-xl text-sm font-bold cursor-pointer transition flex items-center justify-center">
                  {isUploading ? <LoadingSpinner /> : 'Upload'}
                  <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                </label>
              </div>

              <input type="text" placeholder="3D Model URL (.glb)" value={form.model3D?.url || ''} onChange={(e) => setForm({...form, model3D: { url: e.target.value }})} className="md:col-span-2 bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full" />

              <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required rows={3} className="md:col-span-2 bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all w-full resize-none" />
              
              <div className="md:col-span-2 flex gap-4 pt-4 border-t border-gray-100">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-md shadow-blue-600/20 active:scale-95">{editId ? 'Update' : 'Create'} Product</button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-8 py-3 rounded-xl font-bold transition active:scale-95">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-[1.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          {products.length === 0 ? (
            <EmptyState icon={Package} title="No Products" desc="Add products to your inventory to start selling." />
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Product</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Category</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Price</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Stock</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <img 
                          src={p.images?.[0]?.url || getFallbackImage(p.name, 40, 40)} 
                          alt="" 
                          onError={(e) => { e.target.onerror = null; e.target.src = getFallbackImage(p.name, 40, 40) }}
                          className="w-12 h-12 rounded-[1rem] object-cover shadow-sm bg-gray-50 bg-gray-200" 
                        />
                        <span className="text-gray-900 font-bold truncate max-w-[200px]">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-500 font-medium">{p.category}</td>
                    <td className="py-4 px-6 text-gray-900 font-black">₹{p.price?.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${p.stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{p.stock}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-3">
                        <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"><Edit size={18} /></button>
                        <button onClick={() => handleDelete(p._id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

// ORDERS MANAGEMENT
const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getOrders()
        setOrders(data.orders || [])
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [])

  const markDelivered = async (id) => {
    try {
      await updateOrderDeliver(id)
      toast.success('Marked as delivered')
      const { data } = await getOrders()
      setOrders(data.orders || [])
    } catch {
      toast.error('Failed')
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Orders Log</h2>
      </div>

      <div className="bg-white rounded-[1.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          {orders.length === 0 ? (
            <EmptyState icon={ShoppingCart} title="No Orders" desc="You don't have any orders yet." />
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Order ID</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Customer</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Total</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Paid</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Status</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 text-gray-500 font-mono text-xs font-medium">{order._id?.slice(-8)}</td>
                    <td className="py-4 px-6 text-gray-900 font-bold">{order.user?.name || 'Guest'}</td>
                    <td className="py-4 px-6 text-gray-900 font-black">₹{order.totalPrice?.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${order.isPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{order.isPaid ? 'Yes' : 'No'}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        order.orderStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-600' :
                        order.orderStatus === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                        'bg-orange-50 text-orange-600'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {!order.isDelivered && (
                        <button onClick={() => markDelivered(order._id)} className="text-xs bg-gray-900 hover:bg-gray-800 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-md mt-1 mb-1 shadow-gray-900/10 active:scale-95">
                          Mark Delivered
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

// USERS TAB
const AdminUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getUsers()
        setUsers(data.data || [])
      } catch {
        console.error('Failed to load users')
      }
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Global Directory</h2>
      </div>

      <div className="bg-white rounded-[1.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          {users.length === 0 ? (
            <EmptyState icon={Users} title="No Users" desc="No users have signed up yet." />
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">User</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Email</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Role</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100/50 flex items-center justify-center text-sm font-black text-blue-600 border border-blue-100">
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-gray-900 font-bold">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-500 font-medium">{u.email}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest ${u.role === 'admin' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-500 font-medium text-xs">{new Date(u.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

// PAYMENTS & TRANSITIONS
const AdminPayments = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getOrders()
        const sorted = (data.orders || []).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setOrders(sorted)
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Payments Ledger</h2>
      </div>

      <div className="bg-white rounded-[1.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          {orders.length === 0 ? (
            <EmptyState icon={AlertCircle} title="No Payments" desc="No payment transactions found." />
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Transition ID</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Date</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Customer</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Method</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Amount</th>
                  <th className="py-4 px-6 font-bold text-gray-600 uppercase tracking-widest text-[10px]">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs text-blue-600 font-bold uppercase">{order.paymentResult?.razorpay_payment_id || order._id.slice(-12).toUpperCase()}</td>
                    <td className="py-4 px-6 text-gray-500 font-medium">{new Date(order.paidAt || order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric'})}</td>
                    <td className="py-4 px-6 text-gray-900 font-bold">{order.user?.name || 'Guest'}</td>
                    <td className="py-4 px-6">
                      <span className="flex items-center gap-2 text-gray-500 font-medium">
                        <CreditCard size={14} /> {order.paymentMethod}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-900 font-black">₹{order.totalPrice?.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${order.isPaid ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                        {order.isPaid ? 'Success' : 'Failed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

const AdminDashboard = () => {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      toast.error('Admin access required')
    }
  }, [user])

  if (!user || user.role !== 'admin') return null

  const currentPath = location.pathname

  return (
    <div className="min-h-screen bg-[#FBFBFD] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 p-6 pt-32 flex flex-col gap-2 shrink-0 hidden lg:flex">
        <div className="mb-8 mt-2 px-2">
          <p className="text-gray-900 font-black text-2xl tracking-tighter">BuyNext<span className="text-blue-600 font-light ml-1">Admin</span></p>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-2">Control Panel</p>
        </div>
        <div className="flex flex-col gap-2">
          <SideLink to="/admin" icon={LayoutDashboard} label="Overview" active={currentPath === '/admin'} />
          <SideLink to="/admin/payments" icon={DollarSign} label="Payments" active={currentPath === '/admin/payments'} />
          <SideLink to="/admin/products" icon={Package} label="Products" active={currentPath === '/admin/products'} />
          <SideLink to="/admin/orders" icon={ShoppingCart} label="Orders" active={currentPath === '/admin/orders'} />
          <SideLink to="/admin/users" icon={Users} label="Users" active={currentPath === '/admin/users'} />
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className="lg:hidden flex gap-2 p-4 border-b border-gray-100 bg-white w-full fixed top-[72px] z-40 overflow-x-auto shadow-sm">
        <Link to="/admin" className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 shadow-sm ${currentPath === '/admin' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>Overview</Link>
        <Link to="/admin/payments" className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 shadow-sm ${currentPath === '/admin/payments' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>Payments</Link>
        <Link to="/admin/products" className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 shadow-sm ${currentPath === '/admin/products' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>Products</Link>
        <Link to="/admin/orders" className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 shadow-sm ${currentPath === '/admin/orders' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>Orders</Link>
        <Link to="/admin/users" className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 shadow-sm ${currentPath === '/admin/users' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>Users</Link>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 lg:p-10 pt-32 lg:pt-32 w-full overflow-hidden">
        <div className="max-w-6xl mx-auto w-full">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
