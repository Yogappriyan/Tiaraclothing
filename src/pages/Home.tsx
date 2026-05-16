import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import ProductCard from '@/components/ProductCard';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { Truck, ShieldCheck, CreditCard, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';

const FEATURES = [
  { icon: Truck, title: 'Fast Delivery', desc: 'Ships within 48 hours' },
  { icon: ShieldCheck, title: 'Premium Quality', desc: '100% Genuine Fabrics' },
  { icon: CreditCard, title: 'Secure Payment', desc: 'UPI, Cards & NetBanking' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', rating: 5, text: 'Absolutely loved the Saree! The quality of the silk is amazing and the delivery was very fast.' },
  { name: 'Anjali M.', rating: 5, text: 'The Kurti set fits perfectly. The embroidery details are even better than in the photos.' },
  { name: 'Sneha K.', rating: 4, text: 'Great collection of premium kurtis. Will definitely shop again from Tiara.' },
];

export default function Home() {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const q = query(
          collection(db, 'products'), 
          orderBy('created_at', 'desc'), 
          limit(8)
        );
        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => doc.data() as Product);
        setNewArrivals(products);
      } catch (error) {
        console.error('Failed to fetch new arrivals:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, []);

  return (
    <div className="bg-white">
      <Hero />
      <CategoryGrid />

      {/* New Arrivals Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0 text-primary">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent mb-3">CURATED FOR YOU</p>
              <h3 className="text-4xl md:text-5xl font-serif font-medium">New Arrivals</h3>
            </div>
            <Link to="/shop/all" className="text-xs uppercase tracking-widest font-bold border-b border-primary pb-2 hover:text-accent hover:border-accent transition-all">
              Explore All Products
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-12">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-[3/4] bg-gray-100 rounded-sm" />
                  <div className="h-4 bg-gray-100 w-2/3" />
                  <div className="h-4 bg-gray-100 w-1/4" />
                </div>
              ))
            ) : (
              newArrivals.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-20 bg-beige">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[240px] md:h-[300px] bg-[#EAE3D5] rounded-sm overflow-hidden flex items-center justify-center group shadow-sm"
          >
            <div className="absolute inset-0 bg-black/5" />
            <div className="relative text-center z-10 space-y-3 p-6">
              <p className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">Seasonal Offer</p>
              <h1 className="text-4xl md:text-6xl font-serif italic text-gray-800">Summer Ethnic Wear</h1>
              <p className="text-[11px] md:text-sm text-gray-600 tracking-widest uppercase">Timeless elegance for the modern woman</p>
              <button className="mt-6 px-10 py-3 bg-accent text-white text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-gold-hover transition-colors rounded-sm">
                Shop The Collection
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {FEATURES.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-accent">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h5 className="text-lg font-serif font-bold uppercase tracking-widest">{feature.title}</h5>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-beige border-t border-border-prestige">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent mb-4">Happy Clients</h2>
            <h3 className="text-4xl font-serif italic text-primary">Customer Stories</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 border border-border-prestige flex flex-col items-center text-center space-y-6"
              >
                <div className="flex space-x-1 text-accent">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="italic text-gray-700 leading-relaxed font-serif text-lg">"{t.text}"</p>
                <div className="w-10 h-[1px] bg-accent" />
                <span className="text-xs uppercase tracking-widest font-bold">{t.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
