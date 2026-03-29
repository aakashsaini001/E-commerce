import React from 'react'
import { Share2, Globe, Instagram, CreditCard, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'

const Footer = () => {
  const handleShare = (e) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: 'BuyNext Premium Marketplace',
        text: 'Discover curated premium lifestyle nodes at BuyNext.',
        url: window.location.href,
      }).catch((error) => console.error('Error sharing', error));
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <footer className="w-full rounded-t-[3rem] mt-20 bg-surface-container-low dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <span className="text-2xl font-black tracking-tighter text-on-surface">BuyNext</span>
          <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
            Premium marketplace for the next generation of digital lifestyle enthusiasts. Quality curated, globally shipped.
          </p>
          <div className="flex gap-4">
            <button onClick={handleShare} className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors" aria-label="Share">
              <Share2 size={18} strokeWidth={1.5} />
            </button>
            <a className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors" href="#">
              <Globe size={18} strokeWidth={1.5} />
            </a>
            <a className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors" href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div>
          <h5 className="font-bold text-on-surface mb-6 uppercase tracking-widest text-xs">Navigation</h5>
          <ul className="space-y-4 text-sm font-medium text-on-surface-variant">
            <li><a className="hover:text-primary transition-colors" href="#">Newsletter</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Customer Support</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Order Tracking</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Corporate Sales</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-on-surface mb-6 uppercase tracking-widest text-xs">Company</h5>
          <ul className="space-y-4 text-sm font-medium text-on-surface-variant">
            <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Trust Badges</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Sustainability</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-on-surface mb-6 uppercase tracking-widest text-xs">Stay Connected</h5>
          <p className="text-xs text-on-surface-variant mb-4 font-medium mb-6">Join our newsletter for exclusive drops and early access to sales.</p>
          <div className="flex gap-2">
            <input 
              className="bg-white border-none rounded-full px-5 py-3 text-xs flex-1 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
              placeholder="Your email address" 
              type="email"
            />
            <button className="bg-primary text-on-primary px-6 py-3 rounded-full text-xs font-bold hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-primary/20">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm font-medium text-on-surface-variant">© {new Date().getFullYear()} BuyNext Premium Marketplace. All rights reserved.</p>
        <div className="flex gap-6 text-on-surface-variant opacity-60">
          <CreditCard size={20} strokeWidth={1.5} />
          <ShoppingBag size={20} strokeWidth={1.5} />
        </div>
      </div>
    </footer>
  )
}

export default Footer
