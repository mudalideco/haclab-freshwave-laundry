'use client';
import { motion } from 'framer-motion';
import { Droplets, Shirt, Sun, Clock } from 'lucide-react';

const tips = [
  {
    icon: Droplets,
    title: 'Wash in Cold Water',
    description: 'Cold water is gentler on fabrics and colors, preventing shrinkage and fading. Most laundry can be effectively washed in cold water.',
    tip: 'Saves energy too!',
  },
  {
    icon: Shirt,
    title: 'Sort Before You Start',
    description: 'Separate lights from darks, and heavy items from delicates. This prevents color bleeding and ensures each load gets the right treatment.',
    tip: 'Use separate baskets',
  },
  {
    icon: Sun,
    title: 'Air Dry When Possible',
    description: 'Sunlight is a natural disinfectant and helps save energy. Air drying also extends the life of your clothes compared to tumble drying.',
    tip: 'Great for linens & towels',
  },
  {
    icon: Clock,
    title: 'Don&apos;t Let Laundry Sit',
    description: 'Wet clothes left in the washer develop musty odors. Promptly transfer items to the dryer or hang them up to dry after washing.',
    tip: 'Within 30 minutes',
  },
];

export function Blog() {
  return (
    <section id="tips" className="py-20 lg:py-28 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">Laundry Tips</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Pro Tips for Home Laundry
          </h2>
          <p className="text-lg text-slate-600">
            Expert advice to help you get the most out of your laundry routine.
          </p>
        </motion.div>

        {/* Tips Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg shadow-sky-100 border border-sky-100 hover:shadow-xl hover:shadow-cyan-100/50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-sky-100 rounded-xl flex items-center justify-center mb-4">
                <tip.icon className="w-6 h-6 text-cyan-600" />
              </div>

              <h3 className="text-lg font-bold text-cyan-900 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                {tip.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                {tip.description}
              </p>

              {/* Tip Badge */}
              <div className="inline-block bg-cyan-50 text-cyan-700 text-xs font-medium px-3 py-1 rounded-full">
                {tip.tip}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-slate-600 mb-4">
            Want professional results every time?
          </p>
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cyan-600 px-8 text-base font-semibold text-white shadow-lg shadow-cyan-200 transition-all hover:bg-cyan-700"
          >
            Let Us Handle It
          </a>
        </motion.div>
      </div>
    </section>
  );
}