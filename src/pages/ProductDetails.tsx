import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Truck, ShieldCheck, RefreshCcw, Check, ShoppingBag, Heart, ChevronRight, ChevronLeft } from 'lucide-react';
import { db } from '@/lib/firebase';
import { doc, getDoc, getDocs, collection, query, where, limit } from 'firebase/firestore';
import ProductCard from '@/components/ProductCard';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import type { Product } from '@/types';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data() as Product;
          setProduct(data);
          setMainImage(data.images[0]);
          
          // Fetch related
          const q = query(
            collection(db, 'products'),
            where('category', '==', data.category),
            limit(5)
          );
          const querySnapshot = await getDocs(q);
          const related = querySnapshot.docs
            .map(d => d.data() as Product)
            .filter(p => p.id !== id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  // Scroll to top on id change
  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSize('');
    setQuantity(1);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize) {
      alert('Please select a size before adding to cart');
      return;
    }
    
    setIsAdding(true);
    addToCart(product, quantity, selectedSize);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="pt-48 pb-24 flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-48 pb-24 text-center">
        <h2 className="text-2xl font-serif">Product Not Found</h2>
        <Link to="/shop/all" className="text-accent underline mt-4 inline-block">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400 mb-12">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/shop/${product.category.toLowerCase().replace(/ /g, '-')}`} className="hover:text-accent">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary truncate max-w-[150px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-20 md:mb-32">
          {/* Images Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse lg:grid lg:grid-cols-12 gap-4">
            <div className="lg:col-span-2 flex lg:flex-col overflow-x-auto lg:overflow-y-auto space-x-4 lg:space-x-0 lg:space-y-4 pb-2 lg:pb-0 custom-scrollbar">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={cn(
                    "flex-shrink-0 w-20 lg:w-full aspect-[3/4] border-2 transition-all overflow-hidden",
                    mainImage === img ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="lg:col-span-10 relative aspect-[3/4] overflow-hidden bg-gray-50 group">
              <motion.img 
                key={mainImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center space-x-2 text-accent mb-4">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold">(24 Reviews)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-6">
                {product.discount_price ? (
                  <>
                    <span className="text-3xl font-serif text-accent">₹{product.discount_price}</span>
                    <span className="text-xl text-gray-400 line-through">₹{product.price}</span>
                    <span className="bg-red-50 text-red-500 text-[10px] uppercase tracking-widest font-bold px-2 py-1">Save 25%</span>
                  </>
                ) : (
                  <span className="text-3xl font-serif">₹{product.price}</span>
                )}
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Select Size</h4>
                <button className="text-[10px] uppercase tracking-widest text-accent border-b border-accent font-bold">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-12 h-12 flex items-center justify-center text-xs border transition-all",
                      selectedSize === size 
                        ? "bg-primary text-white border-primary" 
                        : "bg-white text-primary border-gray-200 hover:border-accent"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <div className="flex items-center border border-gray-200 justify-between self-start sm:self-auto">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-grow space-x-4">
                <button 
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className={cn(
                    "flex-grow py-4 text-xs uppercase tracking-[0.2em] font-bold transition-all flex items-center justify-center space-x-3",
                    isAdding ? "bg-green-600 text-white" : "bg-primary text-white hover:bg-accent"
                  )}
                >
                  {isAdding ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  <span>{isAdding ? 'Added to Bag' : 'Add to Bag'}</span>
                </button>
                <button className="p-4 border border-gray-200 hover:bg-gray-50 transition-all">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>

              {/* Added to Bag Post-Action message */}
              <AnimatePresence>
                {isAdding && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-green-50 p-4 rounded-lg flex items-center justify-between"
                  >
                    <p className="text-[10px] uppercase tracking-widest font-bold text-green-700">Perfect Choice! Added to your bag.</p>
                    <Link to="/cart" className="text-[10px] uppercase tracking-widest font-bold text-primary underline">View Bag</Link>
                  </motion.div>
                )}
              </AnimatePresence>

            <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-100">
              <div className="flex flex-col items-center text-center space-y-2">
                <Truck className="w-5 h-5 text-accent" />
                <span className="text-[10px] uppercase tracking-widest font-medium">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 border-x border-gray-100">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <span className="text-[10px] uppercase tracking-widest font-medium">Genuine Product</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <RefreshCcw className="w-5 h-5 text-accent" />
                <span className="text-[10px] uppercase tracking-widest font-medium">Easy Returns</span>
              </div>
            </div>

            {/* Description accordion style (simplified) */}
            <div className="pt-8 border-t border-gray-100">
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-4">Product Details</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {product.description}
                <br /><br />
                Elevate your presence with this masterpiece from Tiara Collections. Designed for the modern woman who values tradition, this piece features intricate hand-crafted details and premium fabric that ensures both comfort and style.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="pt-24 border-t border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-medium">You May Also Like</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
