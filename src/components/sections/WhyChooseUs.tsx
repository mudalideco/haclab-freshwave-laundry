'use client';
import { motion } from 'framer-motion';
import { Leaf, Clock, Award, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    icon: Leaf,
    title: 'Eco-Friendly Products',
    description: 'We use biodegradable, phosphate-free detergents that are tough on stains but gentle on your clothes and the environment.',
    stats: '100% Green',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your time. Standard turnaround is 24 hours, with same-day service available for urgent requests.',
    stats: '24hr Average',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Every garment receives meticulous attention. Our experienced team ensures pristine results, from basic wash to delicate dry cleaning.',
    stats: '4.7★ Rating',
  },
  {
    icon: HeartHandshake,
    title: 'Community Trust',
    description: 'Serving Kyanja and surrounding areas with genuine care. We treat your clothes like our own family\'s.',
    stats: '47+ Happy Customers',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-cyan-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-400 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-300 font-semibold tracking-wider uppercase text-sm">Why Freshwave</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Why Choose Us
          </h2>
          <p className="text-lg text-cyan-100">
            We go beyond laundry. Experience the Freshwave difference with our commitment to quality, convenience, and care.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              {/* Icon */}
              <div className="inline-flex mb-6 p-4 bg-cyan-800/50 rounded-2xl group-hover:bg-cyan-700/50 transition-colors">
                <reason.icon className="w-8 h-8 text-cyan-300" />
              </div>

              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {reason.title}
              </h3>
              <p className="text-cyan-200 text-sm leading-relaxed mb-4">
                {reason.description}
              </p>
              <div className="inline-block px-3 py-1 bg-cyan-800/30 rounded-full text-cyan-300 text-sm font-medium">
                {reason.stats}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}