'use client';
import { motion } from 'framer-motion';
import { Shirt, Sparkles, Waves, Truck, Check } from 'lucide-react';

const services = [
  {
    icon: Shirt,
    title: 'Wash & Fold',
    description: 'Daily laundry handled with care. We sort, wash, dry, and fold your everyday clothes to perfection.',
    features: ['Same-day available', 'Color sorting', 'Fabric softener options'],
    price: 'From UGX 2,000/kg',
  },
  {
    icon: Sparkles,
    title: 'Dry Cleaning',
    description: 'Professional dry cleaning for suits, dresses, and delicate fabrics that need special attention.',
    features: ['Stain treatment', 'Leather & suede', 'Wedding dresses'],
    price: 'From UGX 15,000/item',
  },
  {
    icon: Waves,
    title: 'Ironing Service',
    description: 'Crisp, perfectly pressed clothes without the hassle. Professional finish every time.',
    features: ['Steam ironing', 'Hang or fold', 'Wrinkle-free results'],
    price: 'From UGX 1,500/item',
  },
  {
    icon: Truck,
    title: 'Pickup & Delivery',
    description: 'We collect your laundry and deliver it back fresh and clean to your doorstep.',
    features: ['Free pickup > UGX 30k', 'Same-day delivery', 'Flexible scheduling'],
    price: 'Free within Kyanja',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Our Services
          </h2>
          <p className="text-lg text-slate-600">
            From quick wash-and-fold to premium dry cleaning, we have all your laundry needs covered with professional care.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-lg shadow-sky-100 hover:shadow-xl hover:shadow-cyan-200/50 transition-all duration-300 border border-sky-100"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-cyan-200 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-cyan-900 mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {service.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                    <Check className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className="pt-4 border-t border-sky-100">
                <span className="text-cyan-600 font-semibold">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}