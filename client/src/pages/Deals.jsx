import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch top rated/lowest priced as "deals"
    const fetchDeals = async () => {
      try {
        const { data } = await getProducts({ sort: 'ratingDesc', limit: 8 });
        setDeals(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-16 flex justify-between items-end flex-wrap gap-8"
        >
          <div>
            <h1 className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter mb-4 leading-none uppercase italic">
              Exclusive.<span className="text-red-500 font-light not-italic">Deals</span>
            </h1>
            <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs flex items-center gap-2">
              <Sparkles size={14} className="text-red-500" /> Curated discounts on premium nodes
            </p>
          </div>
          <Link to="/products" className="text-red-500 font-black uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-outline-variant/30">
            View All Collection <ArrowRight size={14} />
          </Link>
        </motion.div>

        {/* Hero Deal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500 rounded-[3rem] p-12 lg:p-24 text-white relative overflow-hidden mb-24 shadow-2xl shadow-red-500/20"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
          <div className="relative z-10 max-w-2xl">
            <span className="font-black text-xs uppercase tracking-[0.4em] mb-4 block bg-white/20 text-white px-4 py-2 w-max rounded-full">Flash Allocation</span>
            <h2 className="text-5xl lg:text-7xl font-black uppercase italic tracking-tighter leading-none mb-8">
              Mid-Season Clearance
            </h2>
            <p className="font-bold uppercase tracking-widest opacity-90 mb-10 text-sm">Up to 40% off on selected premium lifestyle components.</p>
            <Link to="/products" className="inline-block bg-white text-red-500 px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform shadow-xl">
              Initiate Discovery
            </Link>
          </div>
        </motion.div>

        {/* Deals Grid */}
        <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-10 text-on-surface">Top Trending Offers</h3>
        
        {loading ? (
          <div className="py-20 flex justify-center"><LoadingSpinner /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {deals.length > 0 ? deals.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            )) : <p className="col-span-4 text-center text-on-surface-variant font-medium py-20">Currently calibrating offers. Please check back later.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Deals;
