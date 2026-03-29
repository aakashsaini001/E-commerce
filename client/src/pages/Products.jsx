import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X, ArrowRight } from 'lucide-react'
import { getProducts } from '../services/api'
import ProductCard from '../components/ProductCard'
import BackButton from '../components/BackButton'

const categories = ['All', 'Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home', 'Gaming Components', 'Other']
const brands = ['All', 'Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'H&M', 'Zara']

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '')
  const [category, setCategory] = useState('All')
  const [filtersOpen, setFiltersOpen] = useState(false)
  
  // Advanced filters
  const [priceRange, setPriceRange] = useState([0, 150000])
  const [selectedBrand, setSelectedBrand] = useState('All')
  const [sort, setSort] = useState('latest')

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = { 
        pageNumber: page,
        minPrice: priceRange[0],
        maxPrice: priceRange[1],
        sort: sort !== 'latest' ? sort : undefined
      }
      if (keyword) params.keyword = keyword
      if (category && category !== 'All') params.category = category
      if (selectedBrand && selectedBrand !== 'All') params.brand = selectedBrand
      
      const { data } = await getProducts(params)
      setProducts(data.products)
      setPages(data.pages)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [page, category, selectedBrand, sort])

  useEffect(() => {
    const kw = searchParams.get('keyword')
    if (kw) {
      setKeyword(kw)
      setPage(1)
    }
  }, [searchParams])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    fetchProducts()
  }

  const resetFilters = () => {
    setCategory('All')
    setSelectedBrand('All')
    setPriceRange([0, 150000])
    setSort('latest')
    setPage(1)
  }

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <BackButton />
        {/* Modern Search & Sort Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter mb-4 leading-none uppercase italic">
              Shop.<span className="text-primary font-light not-italic">Selection</span>
            </h1>
            <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">Discover {products.length}+ curated lifestyle nodes</p>
          </motion.div>

          <div className="flex items-center gap-4 flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative flex-1 group">
              <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Find perfection..."
                className="w-full bg-white/70 backdrop-blur-md border border-white text-on-surface pl-14 pr-12 py-5 rounded-full text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-gray-400 shadow-xl"
              />
              {keyword && (
                <button type="button" onClick={() => { setKeyword(''); setPage(1); }} className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface">
                  <X size={20} />
                </button>
              )}
            </form>
            
            <button 
              onClick={() => setFiltersOpen(true)} 
              className="lg:hidden p-5 bg-white border border-white rounded-full text-on-surface shadow-xl"
            >
              <SlidersHorizontal size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block lg:col-span-3 space-y-12 pr-6 border-r border-outline-variant/30">
            {/* Category Grid */}
            <div>
              <h3 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-8">Categories</h3>
              <div className="flex flex-col gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setCategory(cat); setPage(1) }}
                    className={`flex items-center justify-between py-4 px-6 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all transform hover:translate-x-2 ${
                      category === cat
                        ? 'bg-primary text-on-primary shadow-xl shadow-primary/20'
                        : 'text-on-surface-variant hover:text-on-surface bg-white/40 border border-white'
                    }`}
                  >
                    {cat}
                    {category === cat && <ArrowRight size={14} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Visualizer */}
            <div>
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Price</h3>
                <span className="text-on-surface font-black text-xs tracking-tighter italic">₹{priceRange[1].toLocaleString()}</span>
              </div>
              <div className="px-2">
                <input 
                  type="range" 
                  min="0" 
                  max="150000" 
                  step="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full h-1 bg-outline-variant/30 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-4 text-[9px] items-center">
                  <span className="text-on-surface-variant font-bold uppercase tracking-widest opacity-50">Min (0)</span>
                  <button onClick={() => setPriceRange([0, 150000])} className="text-primary hover:opacity-70 transition font-black uppercase tracking-tighter">Reset</button>
                </div>
              </div>
            </div>

            {/* Brands */}
            <div>
              <h3 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-6">Featured Brands</h3>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-4 py-2 text-[9px] font-bold uppercase tracking-widest rounded-full border transition-all ${
                      selectedBrand === brand 
                        ? 'bg-on-surface text-surface-container-lowest border-on-surface shadow-xl' 
                        : 'bg-white/40 text-on-surface-variant border-white hover:border-outline-variant hover:text-on-surface'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={resetFilters} 
              className="w-full py-5 bg-on-surface text-on-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-black/10"
            >
              Clear All Filters
            </button>
          </aside>

          {/* Catalog Grid */}
          <main className="lg:col-span-9">
            {/* Sorting Header */}
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-outline-variant/20">
              <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-[0.2em]">Active Nodes ({products.length})</span>
              <div className="flex items-center gap-3">
                <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest opacity-50">Sort</span>
                <select 
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-transparent text-on-surface text-xs font-black uppercase tracking-widest focus:outline-none cursor-pointer hover:text-primary transition"
                >
                  <option value="latest">Latest Drop</option>
                  <option value="priceAsc">Price: Low</option>
                  <option value="priceDesc">Price: High</option>
                  <option value="ratingDesc">Top Rated</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-[#111827] rounded-3xl border border-gray-800 h-[450px] animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-40 bg-[#111827]/40 rounded-[3rem] border border-gray-800 border-dashed">
                <Search size={64} className="text-gray-800 mb-8" />
                <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Search yielded no results</h2>
                <p className="text-gray-500 mb-10 max-w-xs text-center font-medium">Refinement is necessary. Try adjusting your category or brand filters.</p>
                <button onClick={resetFilters} className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">Clear selections</button>
              </motion.div>
            ) : (
              <motion.div 
                layout 
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {products.map((product, i) => (
                  <ProductCard key={product._id} product={product} index={i} />
                ))}
              </motion.div>
            )}

            {/* Premium Pagination */}
            {pages > 1 && (
              <div className="flex justify-center mt-20 gap-3">
                {[...Array(pages).keys()].map((x) => (
                  <button
                    key={x + 1}
                    onClick={() => { setPage(x + 1); window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }}
                    className={`w-14 h-14 rounded-full text-base font-bold transition-all ${
                      page === x + 1
                        ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                        : 'bg-transparent border border-gray-800 text-gray-500 hover:border-white hover:text-white'
                    }`}
                  >
                    {String(x + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Slide-out Mobile Filter Panel */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-full max-w-md h-full bg-black border-l border-gray-800 z-[101] p-10 flex flex-col pt-24"
            >
              <button 
                onClick={() => setFiltersOpen(false)} 
                className="absolute top-8 right-8 p-3 text-gray-500 hover:text-white"
              >
                <X size={32} />
              </button>

              <div className="space-y-12 overflow-y-auto no-scrollbar">
                <div>
                  <h3 className="text-primary-500 font-black text-xs uppercase tracking-[0.3em] mb-6">Select Category</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setCategory(cat); setFiltersOpen(false); setPage(1) }}
                        className={`py-4 rounded-2xl text-xs font-bold uppercase tracking-widest border transition-all ${
                          category === cat ? 'bg-white text-black border-white' : 'bg-[#111827] border-gray-800 text-gray-500'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-primary-500 font-black text-xs uppercase tracking-[0.3em]">Price Limit</h3>
                    <span className="text-white font-black">₹{priceRange[1].toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="150000" 
                    step="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                    className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                </div>

                <div className="pt-10">
                  <button 
                    onClick={() => { resetFilters(); setFiltersOpen(false); }} 
                    className="w-full py-5 bg-white text-black font-black uppercase tracking-[0.2em] rounded-2xl text-xs"
                  >
                    Apply & Reset Filters
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Products;
