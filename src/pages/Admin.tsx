import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  Users, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Image as ImageIcon,
  Check,
  X,
  ChevronRight,
  ChevronLeft,
  Lock
} from 'lucide-react';
import { MOCK_PRODUCTS } from '@/data/mockData';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { db, auth } from '@/lib/firebase';
import { collection, getDocs, updateDoc, doc, query, orderBy, setDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import { handleFirestoreError } from '@/lib/utils';

export default function Admin() {
  const { isAdmin, login, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(false);
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(false);

  React.useEffect(() => {
    // If user is logged in but not an admin, redirect them away
    if (user && !isAdmin) {
      navigate('/');
    }
  }, [user, isAdmin, navigate]);

  React.useEffect(() => {
    if (isAdmin) {
      fetchOrders();
      fetchProducts();
    }
  }, [isAdmin]);

  React.useEffect(() => {
    if (isAdmin) {
      if (activeTab === 'orders') {
        fetchOrders();
      } else if (activeTab === 'products') {
        fetchProducts();
      }
    }
  }, [activeTab, isAdmin]);

  const fetchProducts = async () => {
    setIsProductsLoading(true);
    try {
      const q = query(collection(db, 'products'), orderBy('created_at', 'desc'));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        // Seed database if empty
        const batch = writeBatch(db);
        MOCK_PRODUCTS.forEach((product) => {
          const docRef = doc(db, 'products', product.id);
          const sanitizedProduct = {
            ...product,
            discount_price: product.discount_price ?? null
          };
          batch.set(docRef, sanitizedProduct);
        });
        await batch.commit();
        setProducts(MOCK_PRODUCTS);
      } else {
        const fetchedProducts = querySnapshot.docs.map(doc => doc.data() as Product);
        setProducts(fetchedProducts);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setIsProductsLoading(false);
    }
  };

  const fetchOrders = async () => {
    setIsOrdersLoading(true);
    try {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const fetchedOrders = querySnapshot.docs.map(doc => ({
        firestoreId: doc.id,
        ...doc.data()
      }));
      setOrders(fetchedOrders);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setIsOrdersLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (firestoreId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'orders', firestoreId), { status });
      setOrders(prev => prev.map(o => o.firestoreId === firestoreId ? { ...o, status } : o));
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  const handleUpdatePaymentStatus = async (firestoreId: string, paymentStatus: string) => {
    try {
      await updateDoc(doc(db, 'orders', firestoreId), { paymentStatus });
      setOrders(prev => prev.map(o => o.firestoreId === firestoreId ? { ...o, paymentStatus } : o));
    } catch (error) {
      console.error('Failed to update payment status:', error);
    }
  };

  const handleUpdateTracking = async (firestoreId: string, tracking: string) => {
    try {
      await updateDoc(doc(db, 'orders', firestoreId), { tracking });
      setOrders(prev => prev.map(o => o.firestoreId === firestoreId ? { ...o, tracking } : o));
    } catch (error) {
      console.error('Failed to update tracking:', error);
    }
  };

  const stats = [
    { label: 'Products', value: products.length.toString(), icon: Package },
    { label: 'Total Orders', value: orders.length.toString(), icon: ShoppingBag },
    { label: 'Revenue', value: `₹${orders.reduce((acc, o) => acc + parseInt(o.amount.replace(/,/g, '') || '0'), 0).toLocaleString()}`, icon: BarChart3 },
    { label: 'Pending Payments', value: orders.filter(o => o.paymentStatus === 'Pending').length.toString(), icon: Users },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
    } catch (err: any) {
      setError('Invalid admin credentials or unauthorized access.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-3xl shadow-xl w-full max-w-md border border-gray-100"
        >
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-primary">Admin Access</h1>
            <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mt-2">Restricted Area</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent font-serif placeholder:text-gray-200" 
                placeholder="sarmila010416@gmail.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent font-serif placeholder:text-gray-200" 
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-red-500 text-[10px] uppercase tracking-widest font-bold">{error}</p>}
            {user && !isAdmin && <p className="text-red-500 text-[10px] uppercase tracking-widest font-bold">You do not have admin privileges.</p>}
            <button 
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-black transition-all shadow-lg"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-10 text-center">
            <Link to="/" className="text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-primary flex items-center justify-center">
              <ChevronLeft className="w-3 h-3 mr-1" />
              Return to Store
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const discountPriceRaw = formData.get('discount_price');
    const productData: Partial<Product> = {
      name: formData.get('name') as string,
      category: formData.get('category') as any,
      price: Number(formData.get('price')),
      discount_price: discountPriceRaw ? Number(discountPriceRaw) : null,
      inventory: Number(formData.get('inventory')),
      images: [formData.get('imageUrl') as string || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800'],
      sizes: (formData.get('sizes') as string).split(',').map(s => s.trim()),
    };

    try {
      if (editingProduct) {
        const updatedProduct = { ...editingProduct, ...productData };
        await setDoc(doc(db, 'products', editingProduct.id), updatedProduct);
        setProducts(prev => prev.map(p => p.id === editingProduct.id ? updatedProduct : p));
      } else {
        const id = `prod-${Date.now()}`;
        const newProduct: Product = {
          id,
          created_at: new Date().toISOString(),
          description: 'New product added via admin dashboard.',
          ...(productData as Product),
        };
        await setDoc(doc(db, 'products', id), newProduct);
        setProducts(prev => [newProduct, ...prev]);
      }
    } catch (error) {
      handleFirestoreError(error, 'write', 'products', auth);
    }

    setIsAddingMode(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
        setProducts(prev => prev.filter(p => p.id !== id));
      } catch (error) {
        handleFirestoreError(error, 'delete', `products/${id}`, auth);
      }
    }
  };

  return (
    <div className="pt-24 bg-gray-50 min-h-screen flex">
      {/* Admin Header (Simplified based on screenshot) */}
      <header className="fixed top-0 left-0 w-full h-20 bg-white border-b border-gray-100 z-50 flex items-center justify-between px-4 md:px-10">
         <h1 className="text-lg md:text-xl font-serif font-bold text-primary">Tiara Admin</h1>
         <nav className="flex items-center space-x-3 sm:space-x-6 text-[9px] sm:text-[10px] uppercase tracking-widest font-bold">
            <button onClick={() => setActiveTab('overview')} className={cn("hover:text-accent transition-colors", activeTab === 'overview' && "text-accent")}>Dashboard</button>
            <button onClick={() => setActiveTab('products')} className={cn("hover:text-accent transition-colors", activeTab === 'products' && "text-accent")}>Products</button>
            <button onClick={() => setActiveTab('orders')} className={cn("hover:text-accent transition-colors", activeTab === 'orders' && "text-accent")}>Orders</button>
            <Link to="/" className="text-primary/40 hover:text-primary flex items-center">
               <ChevronLeft className="w-3 h-3 mr-1" />
               Store
            </Link>
         </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 pt-32">
        <div className="max-w-6xl mx-auto shadow-none">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold mb-1">
                {activeTab === 'orders' ? 'Orders' : activeTab === 'products' ? 'Products' : 'Store Dashboard'}
              </h1>
              {activeTab === 'overview' && (
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Admin: Sarmila Collections</p>
              )}
            </div>
            {activeTab === 'products' && (
              <button 
                onClick={() => setIsAddingMode(true)}
                className="w-full sm:w-auto bg-primary text-white px-6 py-3 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-accent transition-all flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            )}
          </div>

          {/* Dash Stats */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-sm border border-gray-100 flex items-start justify-between">
                     <div className="space-y-4">
                       <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-500">
                         <stat.icon className="w-4 h-4 text-accent" />
                         <span>{stat.label}</span>
                       </div>
                       <p className="text-3xl font-serif">{stat.label === 'Revenue' ? '₹0' : stat.value}</p>
                     </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <button onClick={() => setActiveTab('products')} className="bg-white p-10 border border-gray-100 text-left space-y-2 group hover:border-accent transition-colors text-primary">
                    <h5 className="text-lg font-serif">Manage Products</h5>
                    <p className="text-[10px] text-gray-400">Add, edit, delete products and manage stock</p>
                 </button>
                 <button onClick={() => setActiveTab('orders')} className="bg-white p-10 border border-gray-100 text-left space-y-2 group hover:border-accent transition-colors text-primary">
                    <h5 className="text-lg font-serif">Manage Orders</h5>
                    <p className="text-[10px] text-gray-400">View orders, update status, confirm payments</p>
                 </button>
              </div>
            </div>
          )}

          {/* Products List */}
          {activeTab === 'products' && (
             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center bg-gray-50/50">
                   <Search className="w-5 h-5 text-gray-300 mr-3" />
                   <input type="text" placeholder="Search products..." className="bg-transparent border-none focus:ring-0 text-sm w-full" />
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gray-50 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                        <th className="px-4 md:px-8 py-4">Product</th>
                        <th className="px-4 md:px-8 py-4 hidden sm:table-cell">Category</th>
                        <th className="px-4 md:px-8 py-4">Price</th>
                        <th className="px-4 md:px-8 py-4 hidden md:table-cell">Stock</th>
                        <th className="px-4 md:px-8 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-sm">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 md:px-8 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                                <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-medium truncate max-w-[100px] md:max-w-[200px]">{p.name}</span>
                            </div>
                          </td>
                          <td className="px-4 md:px-8 py-4 text-gray-500 uppercase text-[10px] tracking-widest font-bold hidden sm:table-cell">{p.category}</td>
                          <td className="px-4 md:px-8 py-4 font-bold">₹{p.discount_price || p.price}</td>
                          <td className="px-4 md:px-8 py-4 hidden md:table-cell">
                             <span className={cn(
                               "px-2 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase",
                               p.inventory > 10 ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500"
                             )}>
                               {p.inventory} in stock
                             </span>
                          </td>
                          <td className="px-4 md:px-8 py-4 text-right space-x-2 md:space-x-4">
                             <button 
                               onClick={() => setEditingProduct(p)}
                               className="text-gray-400 hover:text-accent transition-colors"
                             >
                               <Edit2 className="w-4 h-4" />
                             </button>
                             <button 
                               onClick={() => handleDeleteProduct(p.id)}
                               className="text-gray-400 hover:text-red-500 transition-colors"
                             >
                               <Trash2 className="w-4 h-4" />
                             </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
          )}

          {/* Orders List */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              {isOrdersLoading ? (
                <div className="flex justify-center py-20">
                  <div className="w-10 h-10 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-white p-20 text-center border border-gray-100 rounded-sm">
                   <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                   <p className="text-gray-400 font-serif">No orders placed yet.</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden flex flex-col">
                    {/* Card Header */}
                    <div className="p-6 bg-gray-50/30 flex justify-between items-start border-b border-gray-50">
                      <div>
                        <h3 className="text-sm font-serif font-bold text-primary">{order.id}</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
                          {order.customer.name} · {order.customer.phone} · {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-serif font-bold text-primary">₹{order.amount}</span>
                      </div>
                    </div>

                    {/* Card Content Grid */}
                    <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12 border-b border-gray-50">
                      {/* Left: Customer Details */}
                      <div className="space-y-4">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Customer Details</h4>
                        <div className="space-y-1">
                          <p className="text-sm font-serif text-primary">{order.customer.name}</p>
                          <p className="text-xs text-gray-500">{order.customer.email}</p>
                          <p className="text-xs text-gray-500">{order.customer.phone}</p>
                          <p className="text-xs text-gray-500 leading-relaxed">{order.customer.address}</p>
                          <p className="text-xs text-primary font-medium mt-2 uppercase tracking-widest text-[9px]">
                             UPI Txn: <span className="font-bold">{order.customer.upiTxn}</span>
                          </p>
                        </div>
                      </div>

                      {/* Right: Status Controls */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Order Status</label>
                          <select 
                            className="w-full border border-gray-100 bg-gray-50/50 py-3 px-4 focus:outline-none focus:border-accent text-xs text-primary font-medium transition-all"
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.firestoreId, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Payment Status</label>
                          <select 
                            className="w-full border border-gray-100 bg-gray-50/50 py-3 px-4 focus:outline-none focus:border-accent text-xs text-primary font-medium transition-all"
                            value={order.paymentStatus}
                            onChange={(e) => handleUpdatePaymentStatus(order.firestoreId, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Failed">Failed</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Tracking Details</label>
                          <input 
                            type="text" 
                            placeholder="Enter tracking info"
                            value={order.tracking || ''}
                            onChange={(e) => handleUpdateTracking(order.firestoreId, e.target.value)}
                            onBlur={(e) => handleUpdateTracking(order.firestoreId, e.target.value)}
                            className="w-full border border-gray-100 bg-gray-50/50 py-3 px-4 focus:outline-none focus:border-accent text-xs text-primary transition-all placeholder:text-gray-300"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Order Items Section */}
                    <div className="p-8 space-y-4">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Order Items</h4>
                      <div className="space-y-4">
                        {order.items.map((item: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between group">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-14 bg-gray-100 overflow-hidden rounded-sm border border-gray-50">
                                <img src={item.image} alt="" className="w-full h-full object-cover" />
                              </div>
                              <span className="text-xs font-serif text-primary">{item.name}</span>
                            </div>
                            <div className="flex items-center space-x-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                              <span>Size: {item.size}</span>
                              <span>Qty: {item.qty}</span>
                              <span className="text-primary text-xs font-serif font-bold">₹{item.price}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Product Modal (Add/Edit) */}
      <AnimatePresence>
        {(isAddingMode || editingProduct) && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
              onClick={() => { setIsAddingMode(false); setEditingProduct(null); }}
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-white z-[110] rounded-3xl p-12 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-serif font-bold text-primary">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button onClick={() => { setIsAddingMode(false); setEditingProduct(null); }}>
                   <X className="w-6 h-6 text-primary" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="col-span-2 space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Product Title</label>
                   <input 
                     name="name"
                     required
                     defaultValue={editingProduct?.name}
                     className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent font-serif text-primary" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Category</label>
                   <select name="category" defaultValue={editingProduct?.category} className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent bg-transparent text-sm text-primary">
                      <option value="Kurti Sets">Kurti Sets</option>
                      <option value="Kurtis">Kurtis</option>
                      <option value="Cord sets">Cord sets</option>
                      <option value="Premium Kurtis">Premium Kurtis</option>
                      <option value="3 piece sets">3 piece sets</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Regular Price (₹)</label>
                   <input name="price" required defaultValue={editingProduct?.price} className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent text-sm text-primary" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Stock / Inventory</label>
                   <input name="inventory" required defaultValue={editingProduct?.inventory} type="number" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent text-sm text-primary" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Discounted Price (optional)</label>
                   <input name="discount_price" defaultValue={editingProduct?.discount_price} className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent text-sm text-primary" />
                </div>
                <div className="col-span-2 space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 text-primary">Available Sizes (comma separated)</label>
                   <input 
                     name="sizes"
                     required
                     defaultValue={editingProduct?.sizes.join(', ') || 'S, M, L, XL, XXL'}
                     className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent text-sm text-primary" 
                   />
                </div>
                <div className="col-span-2 space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Image URL</label>
                   <input 
                     name="imageUrl"
                     placeholder="https://images.unsplash.com/photo-..."
                     defaultValue={editingProduct?.images[0]}
                     className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent text-sm text-primary" 
                   />
                </div>

                <div className="col-span-2 pt-4">
                  <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-accent transition-all">
                     {editingProduct ? 'Save Changes' : 'Add Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
