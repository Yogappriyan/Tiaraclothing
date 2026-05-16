import { useState, ChangeEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Smartphone, CheckCircle2, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { db, auth } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError } from '@/lib/utils';

declare var Razorpay: any;

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pinCode: '',
    upiTxn: 'nnn' // Default as seen in screenshot
  });
  const navigate = useNavigate();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompletePurchase = async () => {
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert('Please fill in all required shipping details.');
      return;
    }

    setIsProcessing(true);
    
    try {
      // 1. Create order on the server
      const response = await fetch('/api/create-razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: subtotal }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment order');
      }

      const rzpOrder = await response.json();

      // 2. Configure Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        name: "Tiara Collections",
        description: "Premium Ethnic Wear Purchase",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=200&h=200&fit=crop",
        order_id: rzpOrder.id,
        handler: async function (response: any) {
          // This function runs on SUCCESSFUL payment
          try {
            const orderId = `TC-${new Date().toISOString().replace(/[-:T]/g, "").slice(0, 8)}-${Math.floor(Math.random() * 10000).toString().padStart(4, "0")}`;
            const orderData = {
              id: orderId,
              userId: auth.currentUser?.uid || null,
              customer: {
                name: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                address: `${formData.address}${formData.city ? ', ' + formData.city : ''}${formData.pinCode ? ', ' + formData.pinCode : ''}`,
                upiTxn: response.razorpay_payment_id || 'RZP-PAID' // Razorpay payment ID
              },
              amount: subtotal.toString(),
              status: 'Processing', // Changed from Pending to Processing as it's paid
              paymentStatus: 'Paid',
              paymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              tracking: '',
              createdAt: serverTimestamp(),
              items: cart.map(item => ({
                name: item.name,
                size: item.size,
                qty: item.quantity,
                price: (item.discount_price || item.price).toString(),
                image: item.images[0]
              }))
            };

            await addDoc(collection(db, 'orders'), orderData);
            clearCart();
            
            navigate(`/track-order?id=${orderId}`, { replace: true });
          } catch (err) {
            console.error("Firestore order save error:", err);
            handleFirestoreError(err, 'create', 'orders', auth);
          }
        },
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.phone,
        },
        notes: {
          address: formData.address,
        },
        theme: {
          color: "#000000",
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          }
        }
      };

      const rzp1 = new Razorpay(options);
      
      rzp1.on('payment.failed', function (response: any) {
        alert("Payment failed: " + response.error.description);
        setIsProcessing(false);
      });

      rzp1.open();
    } catch (error: any) {
      console.error('Error placing order:', error);
      alert('Payment initialization failed. Please check if Razorpay keys are configured.');
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="pt-40 pb-24 bg-white min-h-screen">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-primary mb-4 tracking-tight">Order Placed!</h1>
            <p className="text-sm font-bold text-accent mb-2 tracking-widest uppercase">Order ID: {placedOrderId}</p>
            <p className="text-gray-500 mb-10 leading-relaxed">
              Thank you for shopping with Tiara Collections. Your order is pending payment verification. 
              Please share your payment screenshot to <b>+91 7397 527 108</b> on WhatsApp if possible for faster processing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to={`/track-order?id=${placedOrderId}`} 
                className="w-full sm:w-auto px-10 py-4 bg-primary text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black transition-all shadow-lg text-center"
              >
                Track My Order
              </Link>
              <Link 
                to="/" 
                className="w-full sm:w-auto px-10 py-4 border border-primary text-primary text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary hover:text-white transition-all text-center"
              >
                Back to Shop
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 bg-white min-h-screen">
        <div className="container mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-primary mb-4">Bag is empty</h1>
          <Link to="/" className="text-accent text-[10px] uppercase tracking-widest font-bold border-b border-accent pb-1">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex justify-center mb-12">
           <Link to="/cart" className="flex items-center text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-accent transition-colors">
             <ChevronLeft className="w-4 h-4 mr-2" />
             Return to Cart
           </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-6xl mx-auto">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-12">
            <section>
              <h2 className="text-sm uppercase tracking-[0.2em] font-bold mb-8 flex items-center">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-[10px] flex items-center justify-center mr-3">1</span>
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                  <input 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    type="text" 
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-colors text-sm" 
                    placeholder="Name" 
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Phone Number</label>
                  <input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    type="tel" 
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-colors text-sm" 
                    placeholder="+91 9867534239" 
                    required
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    type="email" 
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-colors text-sm" 
                    placeholder="example@gmail.com" 
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Address</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-colors text-sm resize-none" 
                    rows={3} 
                    placeholder="Street name, landmark, near by..."
                    required
                  ></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">City</label>
                  <input 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    type="text" 
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-colors text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">PIN Code</label>
                  <input 
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleInputChange}
                    type="text" 
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-colors text-sm" 
                  />
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-sm uppercase tracking-[0.2em] font-bold mb-8 flex items-center text-primary">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-[10px] flex items-center justify-center mr-3 font-sans">2</span>
                Payment Method
              </h2>
              <div className="space-y-6">
                <div className={cn(
                  "flex flex-col md:flex-row items-center justify-between p-8 border border-accent bg-accent/5 rounded-sm gap-6"
                )}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <ShieldCheck className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest font-bold block text-primary">Secure Online Payment</span>
                      <p className="text-[10px] text-gray-400 mt-1">UPI, Card, Net Banking via Razorpay</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border border-gray-100 rounded-sm">
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    * Click "Complete Purchase" below to proceed to our secure payment gateway. Your order will be processed instantly after successful payment.
                  </p>
                </div>
              </div>
            </section>

            <button 
              onClick={handleCompletePurchase}
              disabled={isProcessing}
              className={cn(
                "w-full bg-primary text-white py-5 text-sm uppercase tracking-[0.3em] font-bold transition-all flex items-center justify-center space-x-4",
                isProcessing ? "opacity-70 cursor-not-allowed" : "hover:bg-black"
              )}
            >
               {isProcessing ? (
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
               ) : (
                 <ShieldCheck className="w-5 h-5" />
               )}
               <span>{isProcessing ? 'Processing Payment...' : `Complete Purchase — ₹${subtotal}`}</span>
            </button>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-5">
            <div className="bg-cream p-10 border border-beige sticky top-32">
              <h3 className="text-sm uppercase tracking-[0.2em] font-bold mb-8 border-b border-beige pb-4">Order Items</h3>
              <div className="space-y-6 mb-10 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item, idx) => (
                  <div key={`${item.id}-${item.size}-${idx}`} className="flex space-x-4">
                    <div className="w-16 h-20 bg-gray-50 flex-shrink-0">
                      <img src={item.images[0]} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex justify-between">
                      <div>
                        <h4 className="text-xs font-serif leading-snug">{item.name}</h4>
                        <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Qty: {item.quantity} | Size: {item.size}</p>
                      </div>
                      <span className="text-xs font-bold">₹{(item.discount_price || item.price) * item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 pt-6 border-t border-beige">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-xs">
                   <span className="text-gray-500">Shipping</span>
                   <span className="text-green-600 font-bold uppercase tracking-widest text-[9px]">Free</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-beige">
                  <span className="font-serif text-lg font-bold">Total Payable</span>
                  <span className="text-xl font-serif font-bold text-accent">₹{subtotal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
