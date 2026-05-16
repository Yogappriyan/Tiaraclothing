import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Wishlist() {
  return (
    <div className="pt-40 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="max-w-md mx-auto"
        >
          <div className="w-24 h-24 bg-cream rounded-full flex items-center justify-center mx-auto mb-8 text-accent">
            <Heart className="w-10 h-10 stroke-[1.5]" />
          </div>
          <h1 className="text-4xl font-serif font-bold text-primary mb-4 tracking-tight">Your Wishlist</h1>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Your wishlist is currently empty. Star items you love and they'll appear here for later.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center space-x-3 px-10 py-4 bg-primary text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black transition-all shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Discover Collections</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
