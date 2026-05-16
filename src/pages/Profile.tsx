import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, LogOut, Package, Clock, ChevronRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const ordersData = querySnapshot.docs.map(doc => ({
          firestoreId: doc.id,
          ...doc.data()
        }));
        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="pt-32 pb-24 bg-[#FCFBF8] min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-8">
          <div className="flex items-center space-x-8">
            <div className="w-24 h-24 bg-white shadow-xl flex items-center justify-center text-3xl font-serif text-primary border border-gray-50 relative group">
              <div className="absolute inset-2 border border-gray-100 opacity-50"></div>
              {user.displayName?.charAt(0) || user.email?.charAt(0).toUpperCase() || 'V'}
            </div>
            <div>
              <h1 className="text-5xl md:text-7xl font-serif text-primary tracking-tight mb-2">
                {user.displayName || user.email?.split('@')[0] || 'Vishwa'}
              </h1>
              <div className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.25em] font-black text-gray-300">
                <span>Member ID: {user.uid.slice(0, 8).toUpperCase()}</span>
                <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                <span>{user.email}</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 text-red-500 hover:text-red-700 transition-colors py-3 px-6 border border-red-100 hover:bg-red-50 text-[10px] uppercase tracking-[0.2em] font-black"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit Account</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <button className="w-full text-left p-8 bg-white border border-primary shadow-2xl flex items-center justify-between group">
              <div className="flex items-center space-x-4">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-black underline decoration-gray-200 underline-offset-8">Order History</span>
              </div>
              <ChevronRight className="w-4 h-4 text-primary" />
            </button>
            <button className="w-full text-left p-8 bg-gray-50 border border-transparent hover:border-gray-100 flex items-center justify-between group opacity-40">
              <div className="flex items-center space-x-4">
                <div className="w-5 h-5 flex items-center justify-center">
                   <Package className="w-4 h-4 text-gray-400" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-black">Curated Wishlist</span>
              </div>
            </button>
          </div>

          {/* Transactions List */}
          <div className="lg:col-span-9">
            <div className="mb-12 border-b border-gray-100 pb-8 flex items-baseline justify-between">
              <h2 className="text-4xl font-serif text-primary italic">Your Transactions</h2>
            </div>

            {loading ? (
              <div className="py-20 flex justify-center">
                <div className="w-10 h-10 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white border border-gray-100 p-20 text-center rounded-sm">
                <Clock className="w-12 h-12 text-gray-200 mx-auto mb-6" />
                <p className="text-gray-400 font-serif text-lg italic">No acquisitions recorded yet.</p>
                <Link to="/" className="text-accent text-[10px] uppercase tracking-widest font-black mt-6 inline-block border-b border-accent pb-1">Start Exploring</Link>
              </div>
            ) : (
              <div className="space-y-12">
                {orders.map((order) => (
                  <div key={order.firestoreId} className="bg-white border border-gray-100 p-8 md:p-12 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
                    {/* Status corner */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 -mr-16 -mt-16 rotate-45 group-hover:bg-accent/5 transition-colors"></div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 relative z-10">
                      <div className="flex items-center space-x-8">
                        <div className="w-16 h-16 bg-orange-50 flex items-center justify-center text-orange-500 rounded-sm">
                           <Clock className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="text-[9px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2">Tracking ID: <span className="text-primary">{order.id}</span></div>
                          <h3 className="text-3xl font-serif italic text-primary uppercase tracking-tighter">{order.status}</h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-serif text-primary mb-1">₹{order.amount}</div>
                        <div className="text-[8px] uppercase tracking-[0.2em] font-black text-gray-300">Verified Transaction</div>
                        <Link to={`/track-order?id=${order.id}`} className="text-[8px] uppercase tracking-[0.2em] font-black text-accent mt-4 flex items-center justify-end space-x-1 hover:underline">
                          <span>Live Tracking</span>
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-gray-50">
                      <div>
                        <div className="text-[9px] uppercase tracking-[0.3em] font-black text-blue-200 mb-6">Acquisition List</div>
                        <div className="space-y-4">
                          {order.items.map((item: any, idx: number) => (
                            <div key={idx} className="flex items-center space-x-4">
                              <img src={item.image} alt="" className="w-12 h-14 object-cover grayscale group-hover:grayscale-0 transition-all" />
                              <div className="flex-grow">
                                <div className="text-[10px] font-black text-primary uppercase leading-tight">{item.name} <span className="text-gray-300 mx-1">×</span> {item.qty}</div>
                                <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-1">Size: {item.size}</div>
                              </div>
                              <div className="text-[10px] font-serif text-primary/60">₹{item.price}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="md:border-l md:border-gray-50 md:pl-12">
                         <div className="text-[9px] uppercase tracking-[0.3em] font-black text-blue-200 mb-6">Destination Entity</div>
                         <div className="flex items-start space-x-4">
                           <div className="w-5 h-5 flex items-center justify-center mt-1">
                             <Package className="w-4 h-4 text-gray-200" />
                           </div>
                           <div>
                             <p className="text-xs italic text-gray-600 font-serif leading-relaxed pr-8">
                               {order.customer.address}
                             </p>
                           </div>
                         </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
