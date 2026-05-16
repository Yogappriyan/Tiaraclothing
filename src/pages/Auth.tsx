import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Chrome } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { isAdmin, user, login, register } = useAuth();

  useEffect(() => {
    if (user) {
      if (isAdmin) {
        navigate('/admin');
      } else {
        navigate('/profile');
      }
    }
  }, [user, isAdmin, navigate]);

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password);
      }
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setAuthError('Google login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-12 shadow-2xl rounded-[2.5rem] overflow-hidden relative"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif font-black mb-3 tracking-tight text-primary uppercase">
            Sign in                       
          </h1>
          <p className="text-xs text-gray-400 font-medium italic tracking-wide">
            Authenticating the modern gentleman.
          </p>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-gray-50 text-primary py-5 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-gray-100 transition-all flex items-center justify-center space-x-3 mb-8 border border-gray-100"
        >
          <Chrome className="w-5 h-5" />
          <span>Continue with Google</span>
        </button>

        <div className="relative mb-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <div className="relative flex justify-center text-[8px] uppercase tracking-[0.3em] font-black">
            <span className="bg-white px-4 text-gray-300">Or use credentials</span>
          </div>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div className="space-y-1">
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input 
                name="email"
                type="email" 
                required 
                className="w-full bg-gray-50 border-none rounded-2xl py-5 pl-14 pr-5 focus:ring-2 focus:ring-accent/20 transition-all text-sm text-primary font-medium placeholder:text-gray-300" 
                placeholder="Email Address" 
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input 
                name="password"
                type="password" 
                required 
                className="w-full bg-gray-50 border-none rounded-2xl py-5 pl-14 pr-5 focus:ring-2 focus:ring-accent/20 transition-all text-sm text-primary font-medium placeholder:text-gray-300" 
                placeholder="Password" 
              />
            </div>
          </div>

          {authError && <p className="text-red-500 text-[10px] uppercase tracking-widest font-bold text-center px-2">{authError}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-black text-white py-5 rounded-3xl text-[10px] uppercase tracking-[0.3em] font-black hover:bg-primary transition-all flex items-center justify-center space-x-3 shadow-xl disabled:opacity-50 mt-8"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>{isLogin ? 'Sign In Securely' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[9px] uppercase tracking-widest font-black text-accent hover:text-primary transition-colors"
          >
            {isLogin ? "Need an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-50 flex items-center justify-center space-x-2 text-[8px] text-gray-300 uppercase tracking-widest font-black">
           <ShieldCheck className="w-3 h-3" />
           <span>Secure & Encrypted Entrance</span>
        </div>
      </motion.div>
    </div>
  );
}
