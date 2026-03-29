import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, X, Search, User, LogOut, Settings, Heart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useAuthStore from '../context/authStore'
import useCartStore from '../context/cartStore'
import logoImg from '../../logo.png'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuRef, setMenuRef] = useState(null)
  const { user, logout } = useAuthStore()
  const { items } = useCartStore()
  const navigate = useNavigate()
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const isMobile = windowWidth < 1024

  const cartCount = items.reduce((acc, item) => acc + item.qty, 0)

  const handleLogout = () => {
    logout()
    setProfileOpen(false)
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?keyword=${searchQuery}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ease-in-out ${scrolled ? 'bg-white/80 backdrop-blur-2xl shadow-md border-b border-white/40 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Left Section: Logo & Mobile Search Overlay */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {!searchOpen || !isMobile ? (
              <motion.div 
                key="logo" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="flex-shrink-0"
              >
                <Link to="/" className="flex items-center gap-2">
                  <img src={logoImg} alt="BuyNext" className="h-8 w-auto object-contain flex-shrink-0" />
                  <span className={`text-xl xs:text-2xl font-black tracking-tighter transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-on-surface'}`}>
                    BuyNext
                  </span>
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Mobile Search Overlay */}
          <AnimatePresence>
            {searchOpen && isMobile && (
              <motion.form
                key="mobile-search"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: '100%' }}
                exit={{ opacity: 0, width: 0 }}
                onSubmit={handleSearch}
                className="flex lg:hidden items-center gap-2 absolute left-0 right-16 px-6 z-[140] h-full bg-white/5 backdrop-blur-sm"
              >
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if(e.key === 'Escape') {
                        setSearchQuery('')
                        setSearchOpen(false)
                      }
                    }}
                    placeholder="Search products..."
                    autoFocus
                    className="w-full bg-white/95 backdrop-blur-md border border-outline-variant text-on-surface px-4 py-2 pr-10 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-xl transition-all duration-300 ease-in-out"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setSearchOpen(false)
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 hover:opacity-70 cursor-pointer text-lg leading-none"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Center: Navigation (Desktop Only) */}
        <div className="hidden lg:flex items-center gap-10">
          <Link to="/" className="text-sm font-semibold hover:text-primary transition-colors">Home</Link>
          <Link to="/products" className="text-sm font-semibold opacity-80 hover:opacity-100 hover:text-primary transition-colors">Collections</Link>
          <Link to="/categories" className="text-sm font-semibold opacity-80 hover:opacity-100 hover:text-primary transition-colors">Categories</Link>
          <Link to="/deals" className="text-sm font-semibold opacity-80 hover:opacity-100 hover:text-primary transition-colors">Deals</Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Search Toggle */}
          <div className="flex items-center">
            {/* Desktop Search Input (Inline) */}
            <AnimatePresence>
              {searchOpen && (
                <motion.form
                  key="desktop-search"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  onSubmit={handleSearch}
                  className="hidden lg:flex mr-4 relative"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if(e.key === 'Escape') {
                        setSearchQuery('')
                        setSearchOpen(false)
                      }
                    }}
                    placeholder="Search products..."
                    autoFocus
                    className="w-full bg-white/90 backdrop-blur-md border border-outline-variant text-on-surface px-4 py-2 pr-10 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-lg transition-all duration-300 ease-in-out"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setSearchOpen(false)
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 hover:opacity-70 cursor-pointer text-lg leading-none"
                    >
                      ✕
                    </button>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
            <button 
              onClick={() => setSearchOpen(!searchOpen)} 
              className={`p-2.5 rounded-full transition-all active:scale-90 flex items-center justify-center relative z-[130] ${searchOpen ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-white/10 text-on-surface hover:bg-black/5'}`}
              aria-label="Toggle Search"
            >
              {searchOpen ? <X size={20} strokeWidth={2.5} /> : <Search size={22} strokeWidth={2.5} />}
            </button>
          </div>

          {/* Wishlist - Hide on mobile */}
          {user && (
            <Link to="/wishlist" className="hidden md:flex p-2 sm:p-2.5 rounded-full hover:bg-black/5 transition-all active:scale-90 items-center justify-center relative bg-white/10">
              <Heart size={20} className="text-on-surface" strokeWidth={2} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
            </Link>
          )}

          {/* Cart */}
          <Link 
            to="/cart" 
            className="p-2 sm:p-2.5 rounded-full hover:bg-black/5 transition-all active:scale-90 flex items-center justify-center relative bg-white/10"
            aria-label="Cart"
          >
            <ShoppingCart size={20} className="text-on-surface" strokeWidth={2.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-[8px] flex items-center justify-center font-black text-white border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="h-6 w-[1px] bg-outline-variant/30 mx-1 sm:mx-2 hidden xs:block"></div>

          {/* User Section - Dynamic layout */}
          <div className="flex items-center">
            {user ? (
              <div className="relative group/profile ml-1 sm:ml-2">
                <button
                  onClick={() => {
                    if (user.role === 'admin') {
                      navigate('/admin')
                    } else {
                      setProfileOpen(!profileOpen)
                    }
                  }}
                  className="flex items-center gap-2"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-on-surface text-surface-container-lowest flex items-center justify-center text-xs font-bold ring-2 ring-primary/10 transition-all hover:ring-primary/30">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-2xl border border-outline-variant rounded-2xl shadow-2xl overflow-hidden z-[110]"
                    >
                      <div className="px-5 py-4 bg-surface-container-low/50 border-b border-outline-variant">
                        <p className="text-on-surface font-black text-sm tracking-tight uppercase italic">{user.name}</p>
                        <p className="text-on-surface-variant text-[10px] font-medium uppercase tracking-widest opacity-60 truncate">{user.email}</p>
                      </div>
                      <div className="p-2">
                        <Link to="/orders" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-black uppercase tracking-widest text-on-surface hover:bg-black/5 rounded-xl transition-colors">
                          <Settings size={18} strokeWidth={1.5} /> Orders
                        </Link>
                        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-black uppercase tracking-widest text-error hover:bg-error/5 rounded-xl transition-colors w-full text-left">
                          <LogOut size={18} strokeWidth={1.5} /> Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 p-2 sm:px-5 sm:py-2.5 rounded-full bg-on-surface text-surface-container-lowest transition-all active:scale-95 ml-1 sm:ml-2">
                <User size={18} strokeWidth={2.5} />
                <span className="hidden lg:inline text-[10px] font-black uppercase tracking-widest">Sign In</span>
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileOpen(!mobileOpen)} 
            className="lg:hidden p-2 text-on-surface hover:bg-black/5 rounded-full transition-all active:scale-90 z-[120] relative flex items-center justify-center bg-white/10"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={24} className="text-on-surface" strokeWidth={2.5} /> : <Menu size={24} className="text-on-surface" strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100vw' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100vw' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileOpen(false);
            }}
            style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)' }}
            className="fixed inset-0 z-[115] lg:hidden flex flex-col pt-24 p-6 h-[100dvh] w-screen overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full bg-white/50 p-6 rounded-3xl shadow-sm border border-gray-100">
              <span className="text-gray-400 font-semibold text-xs uppercase tracking-widest mb-6 block border-b border-gray-200 pb-2">Navigation</span>
              
              <div className="flex flex-col gap-4 flex-1 overflow-y-auto no-scrollbar">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Collections', path: '/products' },
                  { name: 'Categories', path: '/categories' },
                  { name: 'Curated Deals', path: '/deals' }
                ].map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                    className="border-b border-gray-100 last:border-0 pb-2"
                  >
                    <Link 
                      to={item.path} 
                      onClick={() => setMobileOpen(false)} 
                      className="text-lg font-semibold text-gray-800 tracking-wide hover:text-primary hover:bg-gray-50 active:bg-blue-50 px-4 py-3 rounded-xl transition-all flex items-center justify-between group"
                    >
                      {item.name}
                      <span className="w-8 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Auth/Account Bottom Section */}
              <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.4 }}
                 className="mt-auto border-t border-gray-200 pt-6"
              >
                {user ? (
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 mb-2 px-2">
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-lg font-bold">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-gray-900 font-semibold text-base truncate">{user.name}</p>
                        <p className="text-gray-500 text-xs font-medium truncate">{user.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Link to="/orders" onClick={() => setMobileOpen(false)} className="bg-gray-50 hover:bg-gray-100 p-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-xs uppercase tracking-wider text-gray-700 transition">
                        <Settings size={16} /> Orders
                      </Link>
                      <button onClick={handleLogout} className="bg-red-50 hover:bg-red-100 text-red-600 p-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-xs uppercase tracking-wider transition">
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="w-full bg-primary text-white py-4 rounded-xl font-semibold uppercase tracking-wider text-sm flex items-center justify-center gap-3 shadow-md hover:bg-blue-600 transition active:scale-95">
                    <User size={18} /> Sign In
                  </Link>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
