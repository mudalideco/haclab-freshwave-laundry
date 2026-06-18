'use client';
import { motion } from 'framer-motion';
import { Leaf, Clock, Star, Award } from 'lucide-react';

const stats = [
  { value: '2+', label: 'Years Experience', icon: Clock },
  { value: '47+', label: 'Happy Customers', icon: Star },
  { value: '100%', label: 'Eco-Friendly', icon: Leaf },
  { value: '4.7★', label: 'Google Rating', icon: Award },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=800&auto=format&fit=crop"
                  alt="Freshwave laundry team professionally handling clothes"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Stats Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-2xl shadow-cyan-100">
                <div className="text-4xl font-bold text-cyan-600">2+</div>
                <div className="text-sm text-slate-600">Years serving<br />Kyanja community</div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">Our Story</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Freshwave Laundry Service
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Freshwave Laundry Service has been serving the Kyanja and Kanyanya community 
              with professional, reliable, and eco-friendly laundry solutions. We understand 
              that your time is valuable, which is why we&apos;ve built our service around 
              convenience and quality.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              From everyday wash-and-fold to delicate dry cleaning, our experienced team 
              treats every garment with the utmost care. We use biodegradable detergents 
              that are tough on stains but gentle on your clothes and the environment.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-sky-50 rounded-xl"
                >
                  <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <div className="font-bold text-cyan-900">{stat.value}</div>
                    <div className="text-xs text-slate-500">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}