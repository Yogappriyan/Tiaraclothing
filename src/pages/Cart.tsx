import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '@/contexts/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center min-h-screen">
        <div className="container mx-auto px-6">
          <ShoppingBag className="w-16 h-16 mx-auto text-gray-200 mb-6" />
          <h1 className="text-4xl font-serif mb-6 text-primary">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-10">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="inline-block px-10 py-4 bg-primary text-white text-xs uppercase tracking-widest font-bold hover:bg-accent transition-all">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-serif font-medium mb-12 text-center text-primary">Your Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-8">
            <div className="hidden md:grid grid-cols-12 gap-6 pb-6 border-b border-gray-100 text-[10px] uppercase tracking-widest font-bold text-gray-400">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <AnimatePresence>
              {cart.map((item, idx) => (
                <motion.div 
                  key={`${item.id}-${item.size}-${idx}`} 
                  layout
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 border-b border-gray-100 items-center"
                >
                  <div className="col-span-6 flex items-center space-x-6">
                    <div className="w-24 aspect-[3/4] bg-gray-50 overflow-hidden flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg leading-tight text-primary">{item.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400">Size: {item.size}</p>
                      <button 
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="flex items-center space-x-1 text-[10px] uppercase tracking-widest text-red-500 font-bold pt-2 hover:text-red-700 transition-colors"
                      >
                         <Trash2 className="w-3 h-3" />
                         <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 text-center md:block flex justify-between items-center text-primary">
                    <span className="md:hidden text-[10px] uppercase tracking-widest text-gray-400">Price:</span>
                    <span className="text-sm font-medium">₹{item.discount_price || item.price}</span>
                  </div>

                  <div className="col-span-2 flex justify-center">
                    <div className="flex items-center border border-gray-200">
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="p-2 hover:bg-gray-50 text-primary"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs text-primary">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="p-2 hover:bg-gray-50 text-primary"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 text-right md:block flex justify-between items-center text-primary">
                     <span className="md:hidden text-[10px] uppercase tracking-widest text-gray-400">Total:</span>
                     <span className="text-sm font-bold">₹{(item.discount_price || item.price) * item.quantity}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-cream p-10 space-y-8 sticky top-32 border border-beige">
              <h2 className="text-sm uppercase tracking-[0.2em] font-bold border-b border-beige pb-4 text-primary">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-primary">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 uppercase text-[10px] tracking-widest font-bold">Free Delivery</span>
                </div>
                <div className="pt-4 border-t border-beige flex justify-between items-end text-primary">
                  <span className="font-serif text-xl">Total Amount</span>
                  <span className="text-2xl font-serif text-accent">₹{subtotal}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link 
                  to="/checkout" 
                  className="w-full bg-primary text-white py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-accent transition-all flex items-center justify-center space-x-2"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/" className="w-full text-center py-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-primary transition-colors block">
                  Continue Shopping
                </Link>
              </div>

              <div className="pt-6 text-[10px] text-gray-400 leading-relaxed italic text-center">
                Check out securely with our UPI payment method.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
