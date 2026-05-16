import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const CATEGORIES = [
  { name: 'Kurti Sets', image: 'https://i.postimg.cc/MH2cYbCW/Chat-GPT-Image-May-6-2026-11-04-13-PM.png', path: '/shop/kurti-sets', span: 'col-span-1 row-span-1' },
  { name: 'Cord sets', image: 'https://i.postimg.cc/KzyFqq8r/Chat-GPT-Image-May-6-2026-09-40-56-PM.png', path: '/shop/cord-sets', span: 'col-span-1 row-span-1' },
  { name: 'Kurtis', image: 'https://i.postimg.cc/Hx4mfwJs/Chat-GPT-Image-May-6-2026-09-23-03-PM.png', path: '/shop/kurtis', span: 'col-span-1 row-span-1' },
  { name: 'Premium Kurtis', image: 'https://i.postimg.cc/KYTx5SxR/Chat-GPT-Image-May-6-2026-09-58-49-PM.png', path: '/shop/premium-kurtis', span: 'col-span-1 row-span-1' },
  { name: '3 piece sets', image: 'https://i.postimg.cc/fyn3vjGT/Chat-GPT-Image-May-6-2026-11-05-52-PM.png', path: '/shop/3-piece-sets', span: 'col-span-1 row-span-1' },
];

export default function CategoryGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.4em] font-bold text-accent mb-4">Collections</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-medium">Shop by Category</h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer rounded-sm"
            >
              <Link to={category.path} className="block w-full h-full">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h4 className="text-white text-xs uppercase tracking-widest font-bold">{category.name}</h4>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
