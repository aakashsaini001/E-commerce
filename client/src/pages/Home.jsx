import React, { Suspense, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { Environment, PresentationControls, ContactShadows, Float } from '@react-three/drei'
import { ArrowRight, Bolt, Star, ShoppingBag, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const PlaceholderModel = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshPhysicalMaterial color="#0040df" metalness={0.8} roughness={0.1} clearcoat={1} />
      </mesh>
    </Float>
  )
}

const Home = () => {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)
  const [subscribeSuccess, setSubscribeSuccess] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getProducts({ limit: 4 })
        setFeatured(data.products || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const handleSubscribe = async () => {
    if (!email || !email.includes('@')) {
      alert("Please enter a valid email address.")
      return
    }
    setSubscribing(true)
    
    // Smooth transition before redirect
    setTimeout(() => {
      navigate("/register", { state: { email } })
      setSubscribing(false)
    }, 600)
  }

  return (
    <div className="mesh-gradient min-h-screen pt-32 pb-16">
      {/* Hero Section */}
      <header className="px-6 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Headline */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-8 py-12">
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl md:text-7xl font-black text-on-surface tracking-tighter leading-[1.05] uppercase italic"
            >
              SHOP SMART.<br/>
              <span className="text-primary font-light not-italic">LIVE BETTER.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-on-surface-variant text-lg max-w-xs leading-relaxed font-medium"
            >
              Curated technology and lifestyle essentials designed for the modern professional.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 pt-4"
            >
              <Link to="/products" className="bg-primary text-on-primary px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 ease-in-out">
                Shop Now
              </Link>
              <button 
                onClick={() => navigate('/products')}
                className="bg-surface-container-lowest text-primary px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-surface-bright active:scale-95 hover:scale-105 transition-all duration-300 ease-in-out border border-outline-variant/30 cursor-pointer"
              >
                Explore Deals
              </button>
            </motion.div>
          </div>

          {/* Center: Featured 3D Visual */}
          <div className="lg:col-span-5 relative group min-h-[550px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-surface-container-low rounded-[2rem] overflow-hidden shadow-2xl border border-white/40"
            >
              <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                <PresentationControls global config={{ mass: 2, tension: 500 }} snap={{ mass: 4, tension: 1500 }} rotation={[0, 0.3, 0]} polar={[-Math.PI / 3, Math.PI / 3]} azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}>
                  <Suspense fallback={null}>
                    <PlaceholderModel />
                  </Suspense>
                </PresentationControls>
                <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} />
                <Environment preset="city" />
              </Canvas>
              
              <div className="absolute top-8 left-8 glass-card px-5 py-2.5 rounded-full flex items-center gap-2 border border-white/50 shadow-sm">
                <Star size={14} className="text-primary" fill="currentColor" />
                <span className="text-[10px] font-black tracking-[0.2em] uppercase text-on-surface">3D INTERACTIVE NODE</span>
              </div>
              
              <div className="absolute bottom-10 left-10">
                <h3 className="text-3xl font-black tracking-tighter italic text-on-surface">NovaPro X1</h3>
                <p className="text-on-surface-variant font-bold uppercase tracking-widest text-[10px] mt-1">Experimental Prototype</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Side Cards */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/50 backdrop-blur-md p-8 rounded-[2rem] flex-1 flex flex-col justify-between border border-white shadow-xl group"
            >
              <div>
                <span className="text-[10px] lg:text-[9px] uppercase tracking-[0.3em] font-black text-primary mb-3 block">Audio Protocols</span>
                <h4 className="text-2xl font-black leading-[1.1] tracking-tighter text-on-surface uppercase italic">Elite Cancel<br/>Pods</h4>
              </div>
              <div className="flex justify-between items-end mt-8">
                <div>
                  <p className="text-[10px] font-black uppercase text-on-surface-variant mb-1">Settlement</p>
                  <span className="text-3xl font-black tracking-tighter italic text-on-surface">₹14,999</span>
                </div>
                <button 
                  onClick={() => navigate('/checkout')}
                  aria-label="Open Product"
                  className="bg-on-surface text-surface-container-lowest p-4 rounded-2xl cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:bg-primary"
                >
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-primary p-8 rounded-[2rem] relative overflow-hidden group shadow-2xl shadow-primary/30"
            >
              <div className="relative z-10 text-on-primary">
                <h4 className="font-black text-xl uppercase tracking-tighter italic">Weekly Drop</h4>
                <p className="text-xs font-bold opacity-80 mb-6 uppercase tracking-widest">Limited edition nodes.</p>
                <Link to="/products" className="text-[10px] font-black uppercase tracking-widest border-b-2 border-on-primary/40 pb-1 hover:border-on-primary transition-all duration-300 ease-in-out">
                  Browse Collection
                </Link>
              </div>
              <Bolt size={120} className="absolute -bottom-8 -right-8 opacity-10 group-hover:scale-125 transition-transform duration-700" />
            </motion.div>
          </div>
        </div>
      </header>

      {/* New Arrivals Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16 px-2">
          <div>
            <h2 className="text-5xl font-black tracking-tighter text-on-surface uppercase italic leading-none">New <span className="text-primary font-light not-italic">Arrivals</span></h2>
            <div className="h-1.5 w-12 bg-primary mt-4 rounded-full"></div>
          </div>
          <Link to="/products" className="text-primary font-black uppercase tracking-widest text-[10px] hover:translate-x-1 hover:scale-[1.02] active:scale-95 transition-all duration-300 ease-in-out flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-outline-variant/30">
            View All Collection <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center"><LoadingSpinner /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Seasonal Banner */}
      <section className="my-24 px-6 max-w-7xl mx-auto">
        <div className="relative bg-on-surface rounded-[3rem] overflow-hidden min-h-[450px] shadow-2xl flex items-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-luminosity"></div>
          <div className="relative z-10 p-12 lg:p-24 max-w-2xl">
            <span className="text-primary font-black tracking-[0.4em] uppercase text-xs mb-6 block">Tactical Refresh</span>
            <h2 className="text-6xl md:text-7xl font-black text-on-primary tracking-tighter mb-10 leading-[0.95] uppercase italic">
              Legacy <span className="text-primary not-italic font-light">Inventory</span><br/>
              60% Reduction
            </h2>
            <Link to="/products" className="bg-white text-on-surface px-12 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 active:scale-95 transition-all duration-300 ease-in-out shadow-2xl inline-block cursor-pointer">
              Initiate Discovery
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center border-t border-outline-variant/30">
        <h2 className="text-4xl font-black tracking-tighter text-on-surface mb-6 uppercase italic">Join the <span className="text-primary font-light not-italic">Collective</span></h2>
        <p className="text-on-surface-variant font-medium mb-10 tracking-tight">Stay updated with exclusive drops and prototype releases.</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address" 
            className="flex-1 bg-white px-8 py-5 rounded-full border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ease-in-out font-mono text-xs font-bold w-full"
          />
          <button 
            onClick={handleSubscribe}
            disabled={subscribing}
            className={`px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] transition-all duration-300 ease-in-out cursor-pointer transform ${
              subscribing ? 'opacity-70 scale-95 pointer-events-none text-white bg-on-surface' : subscribeSuccess ? 'bg-emerald-500 text-white' : 'bg-on-surface text-on-primary hover:opacity-90 hover:scale-105 active:scale-95'
            }`}
          >
            {subscribing ? 'Processing...' : subscribeSuccess ? 'Joined!' : 'Join'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default Home
