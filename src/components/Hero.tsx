import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SLIDES = [
  {
    image: 'https://i.postimg.cc/ZRgvnHWy/Chat-GPT-Image-May-7-2026-03-33-01-PM.png',
    title: 'New Arrivals',
    subtitle: 'ELEGANT ETHNIC WEAR',
    cta: 'SHOP NOW',
    link: '/shop/all'
  },
  {
    image: 'https://i.postimg.cc/63S4qcyD/Chat-GPT-Image-May-7-2026-10-15-41-PM.png',
    title: 'Summer Collection',
    subtitle: 'GRACEFUL SAREES & SUITS',
    cta: 'EXPLORE',
    link: '/shop/all'
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full bg-[#E5D5C5] flex items-center overflow-hidden">
      {/* Mobile Image Overlay (Background) */}
      <div className="absolute inset-0 block lg:hidden">
        <AnimatePresence mode="wait">
          <motion.img 
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            src={SLIDES[current].image} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>

      {/* Background/Side Image Wrapper */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute right-0 top-0 w-1/2 h-full hidden lg:block"
        >
          <img 
            src={SLIDES[current].image} 
            alt="Model" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="container mx-auto px-6 h-full flex items-center">
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left z-10 px-4 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs md:text-sm uppercase tracking-[0.4em] mb-4 font-bold text-primary/60">
                {SLIDES[current].subtitle}
              </p>
              <h1 className="text-5xl md:text-8xl font-serif font-medium mb-10 text-primary leading-tight">
                {SLIDES[current].title}
              </h1>
              <Link 
                to={SLIDES[current].link}
                className="px-12 py-4 bg-white text-primary text-xs uppercase tracking-widest font-bold shadow-sm hover:bg-primary hover:text-white transition-all duration-500"
              >
                {SLIDES[current].cta}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slider Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center text-primary/30 hover:bg-white hover:text-primary transition-all z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center text-primary/30 hover:bg-white hover:text-primary transition-all z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 items-center z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "h-1 transition-all duration-500 rounded-full",
              current === i ? "w-6 bg-white" : "w-2 bg-white/40"
            )}
          />
        ))}
      </div>
    </section>
  );
}
