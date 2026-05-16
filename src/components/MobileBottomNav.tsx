import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Heart, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const { totalItems } = useCart();
  const { user } = useAuth();

  const NAV_ITEMS = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: ShoppingBag, label: 'Shop', path: '/shop/all' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist' },
    { icon: User, label: 'Profile', path: user ? '/profile' : '/auth' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 py-2 px-6 flex items-center justify-between z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <Link 
            key={item.path} 
            to={item.path}
            className="flex flex-col items-center space-y-1"
          >
            <div className={cn(
              "p-1.5 rounded-xl transition-all duration-300",
              isActive ? "bg-accent/10 text-accent" : "text-gray-400"
            )}>
              <Icon className="w-5 h-5" />
            </div>
            <span className={cn(
              "text-[9px] font-bold uppercase tracking-widest transition-colors",
              isActive ? "text-accent" : "text-gray-400"
            )}>
              {item.label}
            </span>
          </Link>
        );
      })}
      
      <Link to="/cart" className="flex flex-col items-center space-y-1 relative">
        <div className={cn(
          "p-1.5 rounded-xl transition-all duration-300",
          location.pathname === '/cart' ? "bg-accent/10 text-accent" : "text-gray-400"
        )}>
          <ShoppingBag className="w-5 h-5" />
        </div>
        {totalItems > 0 && (
          <span className="absolute -top-1 right-2 bg-accent text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
        <span className={cn(
          "text-[9px] font-bold uppercase tracking-widest transition-colors",
          location.pathname === '/cart' ? "text-accent" : "text-gray-400"
        )}>
          Bag
        </span>
      </Link>
    </div>
  );
}
