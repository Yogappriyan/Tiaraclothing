import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cream pt-20 pb-10 border-t border-beige">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold">TIARA COLLECTIONS</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Celebrating the beauty of Indian ethnic fashion with premium fabrics and timeless designs.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><Link to="/shop/kurti-sets" className="hover:text-accent transition-colors">Kurti Sets</Link></li>
              <li><Link to="/shop/cord-sets" className="hover:text-accent transition-colors">Cord sets</Link></li>
              <li><Link to="/shop/kurtis" className="hover:text-accent transition-colors">Kurtis</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-6">Help</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-accent transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns" className="hover:text-accent transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>hello@tiaracollections.com</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest">
           <span>© 2026 Tiara Collections</span>
           <div className="flex space-x-6">
             <span>Premium Quality</span>
             <span>Fast Delivery</span>
             <span>Secure Payment</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
