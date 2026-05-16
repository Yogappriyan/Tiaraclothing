import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-2 border border-gray-100 hover:shadow-sm transition-all duration-500 group"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 mb-4">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {/* Badges (Screenshot match) */}
        {product.discount_price && (
          <div className="absolute top-3 left-3 bg-[#D4845D] text-white text-[9px] uppercase tracking-widest font-bold px-2 py-1">
             -{Math.round(((product.price - product.discount_price) / product.price) * 100)}%
          </div>
        )}

        {/* Favorite Icon */}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-accent transition-colors bg-white/60">
          <Heart className="w-4 h-4" />
        </button>

        {/* Size Pill (on hover) - Hidden on touch devices or shown differently */}
        <div className="absolute bottom-4 inset-x-4 bg-white/90 py-1.5 text-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 border border-gray-100 hidden sm:block">
           <p className="text-[9px] uppercase tracking-widest font-bold text-primary">S / M / L / XL / XXL</p>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col items-start px-1 pb-2">
        <Link to={`/product/${product.id}`} className="mb-0.5 w-full">
          <h3 className="text-[10px] sm:text-[11px] font-medium text-gray-600 transition-colors uppercase truncate">
            {product.name}
          </h3>
        </Link>
        <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-gray-300 mb-2">{product.category}</p>
        <div className="flex items-center space-x-2">
          <span className="text-xs sm:text-sm font-bold text-primary">₹{(product.discount_price || product.price).toLocaleString()}</span>
          {product.discount_price && (
            <span className="text-[9px] sm:text-[10px] line-through text-gray-400">₹{product.price.toLocaleString()}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
