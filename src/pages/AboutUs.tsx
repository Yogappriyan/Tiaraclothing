import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <p className="text-[10px] uppercase tracking-[0.4em] text-accent mb-6 font-bold">Our Journey</p>
          <h1 className="text-5xl md:text-7xl font-serif font-medium mb-12 tracking-tight">Crafting Memories Since 2018</h1>
          <p className="text-lg text-gray-500 leading-relaxed font-light">
            Tiara Collections was born from a passion for preserving India's rich textile heritage while catering to the modern woman's evolving style. What started as a small boutique has grown into a premium ethnic fashion destination.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] bg-cream relative overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop" 
              alt="Artisan" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="space-y-8">
            <h2 className="text-3xl font-serif font-medium">The Heart of Craftsmanship</h2>
            <p className="text-gray-600 leading-relaxed">
              Every piece in our collection is a testament to the dedication of local artisans. We work closely with weavers from Mangalgiri, embroidery experts from Lucknow, and silk masters from Kanchipuram to ensure every thread tells a story of perfection.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 text-accent font-bold text-xs uppercase tracking-tighter italic">01</div>
                <div>
                  <h3 className="font-serif font-bold text-lg">Sustainable Luxury</h3>
                  <p className="text-sm text-gray-500">We prioritize eco-friendly fabrics and ethical production methods.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 text-accent font-bold text-xs uppercase tracking-tighter italic">02</div>
                <div>
                  <h3 className="font-serif font-bold text-lg">Unwavering Quality</h3>
                  <p className="text-sm text-gray-500">Rigorous quality checks at every stage, from fabric to final stitch.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision Quote */}
        <section className="py-24 bg-cream rounded-[4rem] text-center px-12 relative overflow-hidden">
          <Quote className="w-20 h-20 text-accent/10 absolute top-10 left-10" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
             <h4 className="text-2xl md:text-4xl font-serif font-medium italic mb-8 leading-snug">
               "Our vision is to empower every woman to embrace her heritage with confidence and grace, making everyday moments feel like a celebration."
             </h4>
             <div className="w-12 h-px bg-accent mx-auto mb-6" />
             <span className="text-xs uppercase tracking-[0.4em] font-bold">Sarmila, Founder</span>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
