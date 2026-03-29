import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categoriesData = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop' },
  { name: 'Clothing', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop' },
  { name: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop' },
  { name: 'Home', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop' },
  { name: 'Gaming Components', image: 'https://images.unsplash.com/photo-1587831990711-2eb26fcb7393?q=80&w=800&auto=format&fit=crop' },
  { name: 'Other', image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=800&auto=format&fit=crop' }
];

const Categories = () => {
  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16 px-4 md:px-12 relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter mb-4 leading-none uppercase italic">
            Shop by.<span className="text-primary font-light not-italic">Category</span>
          </h1>
          <p className="text-on-surface-variant font-medium tracking-tight uppercase text-xs">Curated selections for premium lifestyle</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {categoriesData.map((category, index) => (
            <motion.div 
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/products?category=${encodeURIComponent(category.name)}`} className="block relative h-[400px] rounded-[2rem] overflow-hidden bg-surface-container-low shadow-xl">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div>
                    <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">{category.name}</h3>
                    <p className="text-white/80 text-[10px] font-bold tracking-widest uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Explore Selection</p>
                  </div>
                  <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
