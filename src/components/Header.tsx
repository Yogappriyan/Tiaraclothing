import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X, User, ShieldCheck, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Kurti Sets', path: '/shop/kurti-sets' },
  { name: 'Kurtis', path: '/shop/kurtis' },
  { name: 'Cord sets', path: '/shop/cord-sets' },
  { name: 'Premium Kurtis', path: '/shop/premium-kurtis' },
  { name: '3 piece sets', path: '/shop/3-piece-sets' },
  { name: 'Track Order', path: '/track-order' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin, user, logout } = useAuth();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and search on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Scroll lock when mobile menu or search is open
  useEffect(() => {
    if (mobileMenuOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen, searchOpen]);

  const handleLogout = () => {
    logout();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop/all?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        // Mobile is always solid white to prevent transparency issues mentioned by user
        "bg-white border-b border-gray-100",
        // Laptop transition logic preserved
        isScrolled 
          ? "lg:bg-white/95 lg:backdrop-blur-md py-3 shadow-sm" 
          : "lg:bg-white lg:py-4 lg:border-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Icon */}
        <button 
          className="lg:hidden p-2 -ml-2"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6 text-primary" />
        </button>
 
        {/* Logo */}
        <Link 
          to="/" 
          className="text-xl md:text-2xl font-serif tracking-tight text-primary hover:text-accent transition-colors duration-300"
        >
          Tiara Collections
        </Link>
 
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] font-bold transition-all duration-300 rounded-sm",
                location.pathname === link.path 
                  ? "bg-primary text-white" 
                  : "text-primary/60 hover:bg-accent/10 hover:text-accent"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
 
        {/* Icons */}
        <div className="flex items-center space-x-2 sm:space-x-4 md:space-x-5 text-primary">
          <button 
            onClick={() => setSearchOpen(true)}
            className="p-1 hover:text-accent transition-colors"
          >
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>
          
          <Link to="/wishlist" className="p-1 hover:text-accent transition-colors">
            <Heart className="w-5 h-5 stroke-[1.5]" />
          </Link>
          
          <Link to="/cart" className="p-1 hover:text-accent transition-colors relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[8px] sm:text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          
          {/* User Section */}
          {user ? (
            <div className="flex items-center space-x-3 sm:space-x-4">
              {isAdmin && (
                <Link 
                  to="/admin" 
                  className="hidden md:flex items-center space-x-2 px-5 py-2.5 rounded-full border border-accent/30 text-accent hover:bg-accent/5 transition-all group"
                  title="Admin Dashboard"
                >
                  <ShieldCheck className="w-4 h-4 stroke-[2]" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-black">Admin Panel</span>
                </Link>
              )}
              <Link to="/profile" className="p-1 hover:text-accent transition-colors group" title="Account">
                 <User className="w-5 h-5 stroke-[1.5]" />
              </Link>
              <button 
                onClick={handleLogout} 
                className="p-1 hover:text-accent transition-colors group hidden sm:block"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="bg-black text-white px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-black flex items-center space-x-2 hover:bg-primary transition-all">
               <LogOut className="w-4 h-4 rotate-180" />
               <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-md"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-[70] p-10 flex flex-col shadow-2xl overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-3xl font-bold tracking-tighter text-primary">TIARA</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 -mr-3 text-gray-400 hover:text-primary transition-colors bg-gray-50 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col space-y-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-[11px] uppercase tracking-[0.25em] font-black py-4 border-b border-gray-50 transition-all",
                      location.pathname === link.path ? "text-accent pl-2" : "text-primary/80"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="pt-6 border-t border-gray-100 flex flex-col space-y-4">
                  {user ? (
                    <>
                      <Link to="/profile" className="text-xs uppercase tracking-widest font-bold text-primary">My Profile</Link>
                      {isAdmin && <Link to="/admin" className="text-xs uppercase tracking-widest font-bold text-accent">Admin Dashboard</Link>}
                      <button onClick={handleLogout} className="text-left text-xs uppercase tracking-widest font-bold text-gray-400">Sign Out</button>
                    </>
                  ) : (
                    <Link to="/auth" className="text-xs uppercase tracking-widest font-bold text-primary">Sign In / Register</Link>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>

      {/* Search Popup */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
              onClick={() => setSearchOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed inset-0 z-[80] flex items-center justify-center px-6 pointer-events-none"
            >
              <div className="w-full max-w-lg bg-white p-8 md:p-10 shadow-2xl rounded-sm pointer-events-auto" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-black text-primary/40">Search Collection</span>
                  <button 
                    onClick={() => setSearchOpen(false)}
                    className="p-2 -mr-2 text-gray-400 hover:text-primary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSearch} className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="By name or product ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-50 border-b-2 border-primary/5 py-4 px-1 text-xl md:text-2xl font-serif text-primary placeholder:text-gray-300 focus:outline-none focus:border-accent transition-all"
                  />
                  <button 
                    type="submit"
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-accent transition-colors"
                  >
                    <Search className="w-6 h-6" />
                  </button>
                </form>

                <div className="mt-8">
                  <div className="flex flex-wrap gap-2">
                    {NAV_LINKS.slice(2, 6).map(cat => (
                      <Link
                        key={cat.path}
                        to={cat.path}
                        onClick={() => setSearchOpen(false)}
                        className="px-4 py-2 bg-gray-50 rounded-sm text-[9px] uppercase tracking-wider font-bold text-primary/60 hover:bg-accent/5 hover:text-accent transition-all"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
