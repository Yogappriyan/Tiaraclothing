import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Package, Truck, CheckCircle2, Clock, MapPin, ShoppingBag, Smartphone } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('id') || '');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchOrder = async (id: string) => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const q = query(collection(db, 'orders'), where('id', '==', id.trim()));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        setOrder(querySnapshot.docs[0].data());
      } else {
        setError('Order not found. Please check your Order ID.');
        setOrder(null);
      }
    } catch (err) {
      console.error('Error fetching order:', err);
      setError('An error occurred while fetching your order.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      fetchOrder(id);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrder(orderId);
  };

  const getStatusStep = (status: string) => {
    const steps = ['Pending', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
    return steps.indexOf(status);
  };

  const steps = [
    { label: 'Pending', icon: Clock, description: 'Order received' },
    { label: 'Confirmed', icon: CheckCircle2, description: 'Payment verified' },
    { label: 'Shipped', icon: Package, description: 'In transit' },
    { label: 'Out for Delivery', icon: MapPin, description: 'Almost there' },
    { label: 'Delivered', icon: CheckCircle2, description: 'Enjoy your jewelry!' }
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-primary mb-4 tracking-tight">Track Your Order</h1>
          <p className="text-gray-500">Enter your Order ID to check the current status of your purchase.</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-16 relative">
          <input
            type="text"
            placeholder="e.g. TC-20240423-1234"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-sm focus:outline-none focus:border-accent transition-all text-sm font-medium"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-primary text-white text-[10px] uppercase tracking-widest font-bold rounded-sm hover:bg-black transition-all disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Track'}
          </button>
        </form>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 text-red-500 p-4 text-center rounded-sm text-sm border border-red-100"
            >
              {error}
            </motion.div>
          )}

          {order && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Status Header */}
              <div className="bg-primary p-8 text-white rounded-sm shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-70 mb-1">Status of Order</p>
                  <h2 className="text-2xl font-serif font-bold">{order.id}</h2>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-70 mb-1">Estimated Delivery</p>
                  <h3 className="text-lg font-bold">5-7 Business Days</h3>
                </div>
              </div>

              {/* Progress Stepper */}
              <div className="relative py-8">
                <div className="flex flex-col md:flex-row justify-between space-y-8 md:space-y-0 md:space-x-4">
                  {steps.map((step, index) => {
                    const currentStep = getStatusStep(order.status);
                    const isCompleted = index <= currentStep;
                    const isActive = index === currentStep;
                    const Icon = step.icon;

                    return (
                      <div key={index} className="flex md:flex-col items-center md:items-center relative z-10 md:w-32 group">
                        <div className={cn(
                          "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-0 md:mb-4 transition-all duration-500 flex-shrink-0",
                          isCompleted ? "bg-accent text-white shadow-lg" : "bg-gray-100 text-gray-400"
                        )}>
                          <Icon className="w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        
                        <div className="ml-4 md:ml-0 text-left md:text-center">
                          <p className={cn(
                            "text-[10px] md:text-[11px] uppercase tracking-widest font-bold mb-1",
                            isCompleted ? "text-primary" : "text-gray-400"
                          )}>
                            {step.label}
                          </p>
                          <p className="text-[9px] text-gray-400 uppercase tracking-tighter">{step.description}</p>
                        </div>
                        
                        {/* Line connector (Responsive) */}
                        {index < steps.length - 1 && (
                          <>
                            {/* Horizontal line for desktop */}
                            <div className="hidden md:block absolute top-6 left-[80%] w-[100%] h-[2px] bg-gray-100 -z-10 overflow-hidden">
                              <div 
                                className="h-full bg-accent transition-all duration-1000"
                                style={{ width: isCompleted && index < currentStep ? '100%' : '0%' }}
                              />
                            </div>
                            {/* Vertical line for mobile */}
                            <div className="md:hidden absolute top-10 left-5 w-[2px] h-[calc(100%+32px)] bg-gray-100 -z-10 overflow-hidden">
                              <div 
                                className="w-full bg-accent transition-all duration-1000"
                                style={{ height: isCompleted && index < currentStep ? '100%' : '0%' }}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50/50 p-8 rounded-sm border border-gray-100">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-6">Delivery Details</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Shipping To</p>
                      <p className="text-sm text-primary font-medium">{order.customer.name}</p>
                      <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">{order.customer.address}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                      <p className="text-sm text-primary font-medium">{order.customer.phone}</p>
                    </div>
                    {order.tracking && (
                      <div className="bg-accent/5 p-4 rounded-sm border border-accent/10">
                        <p className="text-xs font-bold text-accent uppercase tracking-widest mb-1">Tracking ID</p>
                        <p className="text-sm text-primary font-bold">{order.tracking}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50/50 p-8 rounded-sm border border-gray-100">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-6">Order Summary</h4>
                  <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                    {order.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex gap-4 items-center">
                        <div className="w-12 h-12 bg-white rounded-sm overflow-hidden flex-shrink-0 border border-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow">
                          <p className="text-xs font-medium text-primary line-clamp-1">{item.name}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Qty: {item.qty} · Size: {item.size}</p>
                        </div>
                        <p className="text-xs font-serif font-bold text-primary">₹{item.price}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between items-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Total Amount</p>
                    <p className="text-xl font-serif font-bold text-primary">₹{order.amount}</p>
                  </div>
                </div>
              </div>

              {/* Need Help */}
              <div className="text-center py-12 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-6 font-medium">Have questions about your order?</p>
                <a 
                  href="https://wa.me/917397527108"
                  className="inline-flex items-center space-x-3 text-primary hover:text-accent transition-colors group"
                >
                  <Smartphone className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-widest font-bold group-hover:underline decoration-accent underline-offset-8">Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          )}

          {!order && !loading && !error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <p className="text-gray-400 max-w-xs mx-auto">
                Once we verify your payment, you'll receive updates here about your shipment.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
