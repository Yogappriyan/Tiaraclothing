import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '@/components/ProductCard';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import type { Product } from '@/types';

export default function Shop() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQueryParam = searchParams.get('search');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'products'), orderBy('created_at', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedProducts = querySnapshot.docs.map(doc => doc.data() as Product);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = !category || category === 'all' || p.category.toLowerCase().replace(/ /g, '-') === category;
    
    if (searchQueryParam) {
      const term = searchQueryParam.toLowerCase();
      const matchesSearch = 
        p.name.toLowerCase().includes(term) || 
        p.id.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    }
    
    return matchesCategory;
  });

  const categoryTitle = searchQueryParam 
    ? `SearchResults: "${searchQueryParam}"`
    : !category || category === 'all' 
      ? 'All Collections' 
      : category.replace(/-/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs / Title */}
        <div className="text-center mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-4">Tiara Collections</p>
          <h1 className="text-5xl font-serif font-medium">{categoryTitle}</h1>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col items-center py-10 border-y border-gray-50 mb-12 gap-4">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">{loading ? '...' : filteredProducts.length} PRODUCTS</p>
          <div className="w-12 h-px bg-accent" />
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 flex justify-center w-full"
            >
              <div className="w-10 h-10 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
            </motion.div>
          ) : filteredProducts.length > 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-16"
            >
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i % 12) * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center"
            >
              <p className="text-xl font-serif italic text-gray-400">No products found in this category.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
